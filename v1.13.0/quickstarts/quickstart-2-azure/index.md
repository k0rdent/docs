# QuickStart 2 - Azure target environment

In this QuickStart guide, we'll be gathering information and performing preparatory steps to enable k0rdent (running on your management node) to manage clusters on Azure, and deploying a child cluster.

As noted in the [Guide to QuickStarts](https://docs.k0rdent.io/v1.13.0/quickstarts/index.md), you'll need administrative access to an Azure account to complete this step. If you haven't yet created a management node and installed k0rdent, go back to [QuickStart 1 - Management node and cluster](https://docs.k0rdent.io/v1.13.0/quickstarts/quickstart-1-mgmt-node-and-cluster/index.md).

Note that if you have already done one of the other quickstarts, such as our AWS QuickStart ([QuickStart 2 - AWS target environment](https://docs.k0rdent.io/v1.13.0/quickstarts/quickstart-2-aws/index.md)), you can use the same management cluster, continuing here with steps to add the ability to manage clusters on Azure. The k0rdent management cluster can accommodate multiple provider and credential setups, enabling management of multiple infrastructures. And even if your management node is external to Azure (for example, it could be on an AWS EC2 virtual machine), as long as you permit outbound traffic to all IP addresses from the management node, this should work fine. A big benefit of k0rdent is that it provides a single point of control and visibility across multiple clusters on multiple clouds and infrastructures.

Note

**Cloud Security 101:** k0rdent requires *some* but not *all* permissions to manage Azure resources via the CAPZ (ClusterAPI for Azure) provider.

A best practice for using k0rdent with Azure (this pattern is repeated with other clouds and infrastructures) is to create a new Azure Cluster Identity and Service Principal (SP) on your account with the particular permissions k0rdent and CAPZ require. In this section, we'll create and configure those identity abstractions, and perform other steps to make required credentials accessible to k0rdent in the management node.

Note

If you're working on a shared Azure account, please ensure that the Azure Cluster Identity and Service Principal are not already set up before creating new abstractions.

Creating user identity abstractions with minimal required permissions is one of several principle-of-least-privilege mechanisms used to help ensure security as organizations work with Kubernetes at progressively greater scales. For more on k0rdent security best practices, please see the [Administrator Guide](https://docs.k0rdent.io/v1.13.0/admin/index.md).

## Install the Azure CLI (az)

The Azure CLI (az) is required to interact with Azure resources. Install it according to instructions in [How to install the Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli). For Linux/Debian (i.e., Ubuntu Server), it's one command:

```
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
```

## Log in with Azure CLI

Run the az login command to authenticate your session with Azure.

```
az login
```

## Register resource providers

Azure Resource Manager uses resource providers to manage resources of all different kinds, and required providers must be registered with an Azure account before k0rdent and CAPZ can work with them.

You can list resources registered with your account using Azure CLI:

```
az provider list --query "[?registrationState=='Registered']" --output table
```

And see a listing like this:

```
Namespace                             RegistrationState
-----------------------------------   -----------------
Microsoft.Compute                     Registered
Microsoft.Network                     Registered
```

You can then select from the commands below (or enter all of them) to register any unregistered resources that k0rdent and CAPZ require:

```
az provider register --namespace Microsoft.Compute
az provider register --namespace Microsoft.Network
az provider register --namespace Microsoft.ContainerService
az provider register --namespace Microsoft.ManagedIdentity
az provider register --namespace Microsoft.Authorization
```

## Get your Azure Subscription ID

Use the following command to list Azure subscriptions and their IDs:

```
az account list -o table
```

The output will look like this:

```
Name                     SubscriptionId                    TenantId
-----------------------  -------------------------------   -----------------------------
My Azure Subscription    SUBSCRIPTION_ID_SUBSCRIPTION_ID   TENANT_ID_TENANT_ID_TENANT_ID
```

The Subcription ID is in the second column.

## Create a Service Principal for k0rdent

The Service Principal is like a password-protected user that CAPZ will use to manage resources on Azure. To create it, run the following command with the Azure CLI, replacing `<subscription-id>` with the ID you copied earlier.

```
az ad sp create-for-rbac --role contributor --scopes="/subscriptions/<subscription-id>"
```

You'll see output that resembles what's below:

```
{
 "appId": "SP_APP_ID_SP_APP_ID",
 "displayName": "azure-cli-2024-10-24-17-36-47",
 "password": "SP_PASSWORD_SP_PASSWORD",
 "tenant": "SP_TENANT_SP_TENANT"
}
```

Capture this output and secure the values it contains. We'll need several of these in a moment.

## Create a Secret object with the Azure credentials

In this quickstart we're assuming a self-managed Azure clusters (non-AKS) so create a `Secret` object that stores the `clientSecret` (password) from the Service Principal. Create a YAML file called `azure-cluster-identity-secret.yaml`, as follows, inserting the password for the Service Principal (represented by the placeholder `SP_PASSWORD_SP_PASSWORD` above):

Note

The `Secret` name, in this case, needs to be exactly `azure-cluster-identity-secret`. See [credential secret](https://docs.k0rdent.io/v1.13.0/appendix/appendix-providers/#credential-secret) for details.

```
apiVersion: v1
kind: Secret
metadata:
  name: azure-cluster-identity-secret
  namespace: kcm-system
  labels:
    k0rdent.mirantis.com/component: "kcm"
stringData:
  clientSecret: SP_PASSWORD_SP_PASSWORD # Password retrieved from the Service Principal
type: Opaque
```

Apply the YAML to the k0rdent management cluster using the following command:

```
kubectl apply -f azure-cluster-identity-secret.yaml
```

You should see output resembling this:

```
secret/azure-cluster-identity-secret created
```

## Create the AzureClusterIdentity Object

This object defines the credentials k0rdent and CAPZ will use to manage Azure resources. It references the `Secret` you just created above.

Create a YAML file called `azure-cluster-identity.yaml`. Make sure that `.spec.clientSecret.name` matches the `metadata.name` in the file you created above.

```
apiVersion: infrastructure.cluster.x-k8s.io/v1beta1
kind: AzureClusterIdentity
metadata:
  name: azure-cluster-identity
  namespace: kcm-system
  labels:
    clusterctl.cluster.x-k8s.io/move-hierarchy: "true"
    k0rdent.mirantis.com/component: "kcm"
spec:
  allowedNamespaces: {}
  clientID: SP_APP_ID_SP_APP_ID # The App ID retrieved from the Service Principal above in Step 2
  clientSecret:
    name: azure-cluster-identity-secret
    namespace: kcm-system
  tenantID: SP_TENANT_SP_TENANT # The Tenant ID retrieved from the Service Principal above in Step 2
  type: ServicePrincipal
```

Apply the YAML to your cluster:

```
kubectl apply -f azure-cluster-identity.yaml
```

You should see output resembling this:

```
azureclusteridentity.infrastructure.cluster.x-k8s.io/azure-cluster-identity created
```

## Create the KCM Credential Object

Create a YAML with the specification of our credential and save it as `azure-cluster-identity-cred.yaml`.

Note that for non-AKS clusters `.spec.kind` must be `AzureClusterIdentity`, and `.spec.name` must match `.metadata.name` of the `AzureClusterIdentity` object created in the previous step.

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: Credential
metadata:
  name: azure-cluster-identity-cred
  namespace: kcm-system
spec:
  identityRef:
    apiVersion: infrastructure.cluster.x-k8s.io/v1beta1
    kind: AzureClusterIdentity
    name: azure-cluster-identity
    namespace: kcm-system
```

Apply the YAML to your cluster:

```
kubectl apply -f azure-cluster-identity-cred.yaml
```

You should see output resembling this:

```
credential.k0rdent.mirantis.com/azure-cluster-identity-cred created
```

## Create the `ConfigMap` resource-template Object

Create a YAML with the specification of our resource-template (and the necessary `StorageClass`) and save it as `azure-cluster-identity-resource-template.yaml`

Note

The `ConfigMap` name, in this case, needs to be exactly `azure-cluster-identity-resource-template`. See [naming the template configmap](https://docs.k0rdent.io/v1.13.0/appendix/appendix-providers/#naming-the-template-configmap) for details.

```
apiVersion: v1
kind: ConfigMap
metadata:
  name: azure-cluster-identity-resource-template
  namespace: kcm-system
  labels:
    k0rdent.mirantis.com/component: "kcm"
  annotations:
    projectsveltos.io/template: "true"
data:
  configmap.yaml: |
    {{- $cluster := .InfrastructureProvider -}}
    {{- $identity := (getResource "InfrastructureProviderIdentity") -}}
    {{- $secret := (getResource "InfrastructureProviderIdentitySecret") -}}
    {{- $subnetName := "" -}}
    {{- $securityGroupName := "" -}}
    {{- $routeTableName := "" -}}
    {{- range $cluster.spec.networkSpec.subnets -}}
      {{- if eq .role "node" -}}
        {{- $subnetName = .name -}}
        {{- $securityGroupName = .securityGroup.name -}}
        {{- $routeTableName = .routeTable.name -}}
        {{- break -}}
      {{- end -}}
    {{- end -}}
    {{- $cloudConfig := dict
      "aadClientId" $identity.spec.clientID
      "aadClientSecret" (index $secret.data "clientSecret" | b64dec)
      "cloud" $cluster.spec.azureEnvironment
      "loadBalancerName" ""
      "loadBalancerSku" "Standard"
      "location" $cluster.spec.location
      "maximumLoadBalancerRuleCount" 250
      "resourceGroup" $cluster.spec.resourceGroup
      "routeTableName" $routeTableName
      "securityGroupName" $securityGroupName
      "securityGroupResourceGroup" $cluster.spec.networkSpec.vnet.resourceGroup
      "subnetName" $subnetName
      "subscriptionId" $cluster.spec.subscriptionID
      "tenantId" $identity.spec.tenantID
      "useInstanceMetadata" true
      "useManagedIdentityExtension" false
      "vmType" "vmss"
      "vnetName" $cluster.spec.networkSpec.vnet.name
      "vnetResourceGroup" $cluster.spec.networkSpec.vnet.resourceGroup
    -}}
    ---
    apiVersion: v1
    kind: Secret
    metadata:
      name: azure-cloud-provider
      namespace: kube-system
    type: Opaque
    data:
      cloud-config: {{ $cloudConfig | toJson | b64enc }}
    ---
    apiVersion: storage.k8s.io/v1
    kind: StorageClass
    metadata:
      name: managed-csi
      annotations:
        storageclass.kubernetes.io/is-default-class: "true"
    provisioner: disk.csi.azure.com
    parameters:
      skuName: StandardSSD_LRS
    reclaimPolicy: Delete
    volumeBindingMode: WaitForFirstConsumer
    allowVolumeExpansion: true
```

Apply the YAML to your cluster:

```
kubectl apply -f azure-cluster-identity-resource-template.yaml
```

```
configmap/azure-cluster-identity-resource-template created
```

## Find your location/region

To determine where to deploy your cluster, you may wish to begin by listing your Azure location/regions:

```
az account list-locations -o table
```

You'll see output like this:

```
DisplayName               Name                 RegionalDisplayName
------------------------  -------------------  -------------------------------------
East US                   eastus               (US) East US
South Central US          southcentralus       (US) South Central US
West US 2                 westus2              (US) West US 2
West US 3                 westus3              (US) West US 3
Australia East            australiaeast        (Asia Pacific) Australia East
. . .
```

What you'll need to insert in your `ClusterDeployment` is the name (center column) of the region to which you wish to deploy.

## List available cluster templates

k0rdent is now fully configured to manage Azure. To create a cluster, begin by listing the available `ClusterTemplate` objects:

```
kubectl get clustertemplate -n kcm-system
```

You'll see output resembling what's below. Grab the name of the Azure standalone cluster template in its present version (in the example below, that's `azure-standalone-cp-1-0-45`):

```
NAMESPACE    NAME                            VALID
kcm-system   adopted-cluster-1-0-2           true
kcm-system   aws-eks-1-0-13                   true
kcm-system   aws-hosted-cp-1-0-46             true
kcm-system   aws-standalone-cp-1-0-43         true
kcm-system   azure-aks-1-0-10                 true
kcm-system   azure-hosted-cp-1-0-49           true
kcm-system   azure-standalone-cp-1-0-45       true
kcm-system   docker-hosted-cp-1-0-15          true
kcm-system   gcp-gke-1-0-15                   true
kcm-system   gcp-hosted-cp-1-0-46             true
kcm-system   gcp-standalone-cp-1-0-43         true
kcm-system   openstack-standalone-cp-1-0-46   true
kcm-system   remote-cluster-1-0-46            true
kcm-system   vsphere-hosted-cp-1-0-45         true
kcm-system   vsphere-standalone-cp-1-0-42     true
```

## Create your ClusterDeployment

Now, to deploy a cluster, create a YAML file called `my-azure-clusterdeployment1.yaml`. We'll use this to create a `ClusterDeployment` object in k0rdent, representing the deployed cluster. The `ClusterDeployment` identifies for k0rdent the `ClusterTemplate` you want to use for cluster creation, the identity credential object you want to create it under, plus the location/region and instance types you want to use to host control plane and worker nodes:

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ClusterDeployment
metadata:
  name: my-azure-clusterdeployment1
  namespace: kcm-system
spec:
  template: azure-standalone-cp-1-0-45 # name of the clustertemplate
  credential: azure-cluster-identity-cred
  config:
    clusterLabels: {}
    location: "AZURE_LOCATION" # Select your desired Azure Location
    subscriptionID: SUBSCRIPTION_ID_SUBSCRIPTION_ID # Enter the Subscription ID used earlier
    controlPlane:
      vmSize: Standard_A4_v2
    worker:
      vmSize: Standard_A4_v2
```

## Apply the ClusterDeployment to deploy the cluster

Finally, we'll apply the `ClusterDeployment` YAML (`my-azure-clusterdeployment1.yaml`) to instruct k0rdent to deploy the cluster:

```
kubectl apply -f my-azure-clusterdeployment1.yaml
```

Kubernetes should confirm this:

```
clusterdeployment.k0rdent.mirantis.com/my-azure-clusterdeployment1 created
```

There will be a delay as the cluster finishes provisioning. Follow the provisioning process with the following command:

```
kubectl -n kcm-system get clusterdeployment.k0rdent.mirantis.com my-azure-clusterdeployment1 --watch
```

## Obtain the cluster's kubeconfig

Now you can retrieve the cluster's `kubeconfig`:

```
kubectl -n kcm-system get secret my-azure-clusterdeployment1-kubeconfig -o jsonpath='{.data.value}' | base64 -d > my-azure-clusterdeployment1-kubeconfig.kubeconfig
```

And you can use the `kubeconfig` to see what's running on the cluster:

```
KUBECONFIG="my-azure-clusterdeployment1-kubeconfig.kubeconfig" kubectl get pods -A
```

## List child clusters

To verify the presence of the child cluster, list the available `ClusterDeployment` objects:

```
kubectl get ClusterDeployments -A
```

```
NAMESPACE    NAME                          READY   STATUS
kcm-system   my-azure-clusterdeployment1   True    ClusterDeployment is ready
```

## Tear down the child cluster

To tear down the child cluster, delete the `ClusterDeployment`:

```
kubectl delete ClusterDeployment my-azure-clusterdeployment1 -n kcm-system
```

```
clusterdeployment.k0rdent.mirantis.com "my-azure-clusterdeployment1" deleted
```

## Next Steps

Now that you've finished the k0rdent QuickStart, we have some suggestions for what to do next:

Check out the [Administrator Guide](https://docs.k0rdent.io/v1.13.0/admin/index.md) ...

- For a more detailed view of k0rdent setup for production
- For details about setting up k0rdent to manage clusters on VMware and OpenStack
- For details about using k0rdent with cloud Kubernetes distros: AWS EKS and Azure AKS
