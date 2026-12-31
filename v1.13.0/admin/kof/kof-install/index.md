# Installing k0rdent Observability and FinOps

## Options

KOF may be installed using different options for each aspect:

| Aspect                                                                                                     | Options                                                                                                                                                                                                                                                                                                             |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Cloud**                                                                                                  | AWS / Azure / OpenStack and others                                                                                                                                                                                                                                                                                  |
| **Air Gap**                                                                                                | Enabled / Disabled                                                                                                                                                                                                                                                                                                  |
| **[Multi-tenancy](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-multi-tenancy/index.md)** with SSO and ACL | Enabled / Disabled                                                                                                                                                                                                                                                                                                  |
| **[Grafana](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-grafana/index.md)** integration                  | Enabled / Disabled                                                                                                                                                                                                                                                                                                  |
| **Connect clusters**                                                                                       | - [Istio](#istio) - [Auto DNS](#dns-auto-config) - [Manual DNS](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/#manual-dns-config)                                                                                                                                                                      |
| **KOF Regional**                                                                                           | - [its own ClusterDeployment](#regional-cluster) - shared with [KCM Region](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-kcm-region/index.md) - shared with Management ([Regionless](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#regionless)) - just a ConfigMap                                        |
| Store KOF data **from Management to**                                                                      | - [Management](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-management) - [Regional](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-regional) - [Third-party](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-third-party) - None |

Each aspect is independent of the others with the only exception being: the regionless setup always stores KOF data from all clusters (including the management cluster) to the management cluster.

It's better to select the right option for each aspect from the start.

## Prerequisites

Before beginning KOF installation, you should have the following components in place:

- A k0rdent management cluster - You can get instructions to create one in the [quickstart guide](https://docs.k0rdent.io/v1.13.0/quickstarts/quickstart-1-mgmt-node-and-cluster/index.md).
- You will also need your infrastructure provider credentials, such as those shown in the [guide for AWS](https://docs.k0rdent.io/v1.13.0/quickstarts/quickstart-2-aws/index.md).
  - Note that you should skip the "Create your `ClusterDeployment`" and later sections.
- Finally, select one of the options:
  - [DNS auto-config](#dns-auto-config) to automate the process for all regional clusters.
  - [Manual DNS config](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/#manual-dns-config) is applied later for each regional cluster separately and manually.
  - [Istio](#istio) service mesh for secure connectivity between clusters. This is the only option which does not need access to create external DNS records for service endpoints such as `kof.example.com`.

For information on long-term storage planning, review the [KOF Retention and Replication](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-retention/index.md) guide.

### DNS auto-config

To avoid [manual configuration of DNS records](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/#manual-dns-config) for service endpoints later, you can automate the process now using [external-dns](https://kubernetes-sigs.github.io/external-dns/latest/). Examples by cloud provider:

AWS

For AWS in production, use the [Node IAM Role](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/aws.md#node-iam-role) or [IRSA](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/aws.md#iam-roles-for-service-accounts) methods in production.

Just for the sake of this demo based on the `aws-standalone` template, however, you can use the most straightforward (though less secure) [static credentials](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/aws.md#static-credentials) method:

1. Create an `external-dns` IAM user with [this policy](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/aws.md#iam-policy).

1. Create an access key and `external-dns-aws-credentials` file, as in:

   ```
   [default]
   aws_access_key_id = <EXAMPLE_ACCESS_KEY_ID>
   aws_secret_access_key = <EXAMPLE_SECRET_ACCESS_KEY>
   ```

1. Create the `external-dns-aws-credentials` secret in the `kof` namespace:

   ```
   kubectl create namespace kof
   kubectl create secret generic \
     -n kof external-dns-aws-credentials \
     --from-file external-dns-aws-credentials
   ```

Azure

To enable DNS auto-config on Azure, use DNS Zone Contributor.

1. Create an Azure service principal with the DNS Zone Contributor permissions. You can find an example [here](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/azure.md#creating-a-service-principal).

1. Create the `azure.json` text file containing [the service principal configuration data](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/azure.md#configuration-file):

   ```
   {
     "tenantId": "<EXAMPLE_TENANT_ID>",
     "subscriptionId": "<EXAMPLE_SUBSCRIPTION_ID>",
     "resourceGroup": "<EXAMPLE_RESOURCE_GROUP>",
     "aadClientId": "<EXAMPLE_SP_APP_ID>",
     "aadClientSecret": "<EXAMPLE_SP_PASSWORD>"
   }
   ```

1. Create the `external-dns-azure-credentials` secret in the `kof` namespace:

   ```
   kubectl create namespace kof
   kubectl create secret generic \
     -n kof external-dns-azure-credentials \
     --from-file azure.json
   ```

   See [external-dns Azure documentation](https://github.com/kubernetes-sigs/external-dns/blob/master/docs/tutorials/azure.md) for more details.

OpenStack and others

Please check `external-dns` [tutorials](https://github.com/kubernetes-sigs/external-dns/tree/master/docs/tutorials) and [new providers](https://github.com/kubernetes-sigs/external-dns?tab=readme-ov-file#new-providers) to find instructions on how to create a secret.

For example the `external-dns-openstack-credentials` could be created by applying the [external-dns-openstack-webhook docs](https://github.com/inovex/external-dns-openstack-webhook/blob/main/README.md#installation).

### Istio

If you've selected to skip both [DNS auto-config](#dns-auto-config) now and [Manual DNS config](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/#manual-dns-config) later, you can apply these steps to enable the [Istio](https://istio.io/) service mesh:

Istio

1. Check the overview in the [k0rdent/istio repository](https://github.com/k0rdent/istio) and this video:

   \[

   \](https://d334iv9pn3108y.cloudfront.net/kof/kof-istio.mp4)

1. Create and label the `kof` namespace to allow Istio to inject its sidecars:

   ```
   kubectl create namespace kof
   kubectl label namespace kof istio-injection=enabled
   ```

1. If you want to enable the [Regionless](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#regionless) setup with Istio, add few `--set` lines from that section to the step 4 below.

1. Install the `k0rdent/istio` charts to the management cluster:

   ```
   helm upgrade -i --reset-values --wait \
     --create-namespace -n istio-system k0rdent-istio \
     oci://ghcr.io/k0rdent/istio/charts/k0rdent-istio \
     --version 0.6.0 \
     --set cert-manager-service-template.enabled=false \
     --set "istiod.meshConfig.extensionProviders[0].name=otel-tracing" \
     --set "istiod.meshConfig.extensionProviders[0].opentelemetry.port=4317" \
     --set "istiod.meshConfig.extensionProviders[0].opentelemetry.service=kof-collectors-daemon-collector.kof.svc.cluster.local" \
     --set-json 'gateway.resource.spec.servers[0]={"port":{"number":15443,"name":"tls","protocol":"TLS"},"tls":{"mode":"AUTO_PASSTHROUGH"},"hosts":["{clusterName}-vmauth.kof.svc.cluster.local"]}'
   ```

   Please use helm v3 until we fix [k0rdent/istio issue #40](https://github.com/k0rdent/istio/issues/40) leading to `UPGRADE FAILED: conflict occurred...` when using helm v4.

### Grafana

Note

Grafana installation and automatic configuration are now disabled in KOF by default. Please check the [Using KOF without Grafana](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-using/index.md) and [Grafana in KOF](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-grafana/index.md) guides.

## Management Cluster

To install KOF on the management cluster, look through the default values of the [kof](https://github.com/k0rdent/kof/blob/v1.10.0/charts/kof/README.md) chart, and apply this example, or use it as a reference:

1. Create an empty `kof-values.yaml` file.

1. Check requirements to the [storage class](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#storage-class-requirements-for-victoriametrics-cluster).

   If you want to use a [default storage class](https://kubernetes.io/docs/concepts/storage/storage-classes/#default-storageclass), but `kubectl get sc` shows no `(default)`, create it. Otherwise you can use a non-default storage class in the `kof-values.yaml` file:

   Non-default storage class

   ```
   kof-mothership:
     values:
       global:
         storageClass: <EXAMPLE_STORAGE_CLASS>
   ```

   If you plan to enable `kof-storage` component (for local/single-cluster deployments), also set:

   ```
   kof-storage:
     values:
       global:
         storageClass: <EXAMPLE_STORAGE_CLASS>
   ```

   If `kubectl get sc` shows nothing or just `kubernetes.io/no-provisioner` in the `PROVISIONER` column, apply [OpenEBS](https://docs.k0sproject.io/stable/examples/openebs/) or similar.

1. If you've applied the [DNS auto-config](#dns-auto-config) section, add the information about `external-dns` credentials to the `kof-values.yaml` file. Examples by cloud provider:

   AWS

   ```
   kof-mothership:
     values:
       kcm:
         kof:
           mcs:
             kof-aws-dns-secrets:
               matchLabels:
                 k0rdent.mirantis.com/kof-aws-dns-secrets: "true"
               secrets:
                 - external-dns-aws-credentials
   ```

   Azure

   ```
   kof-mothership:
     values:
       kcm:
         kof:
           mcs:
             kof-azure-dns-secrets:
               matchLabels:
                 k0rdent.mirantis.com/kof-azure-dns-secrets: "true"
               secrets:
                 - external-dns-azure-credentials
   ```

   OpenStack

   ```
   kof-mothership:
     values:
       kcm:
         kof:
           mcs:
             kof-openstack-dns-secrets:
               matchLabels:
                 k0rdent.mirantis.com/kof-openstack-dns-secrets: "true"
               secrets:
                 - external-dns-openstack-credentials
   ```

   This enables auto-distribution of the DNS secret to regional clusters.

1. Examples of `ClusterDeployments` in [Regional Cluster](#regional-cluster) and [Child Cluster](#child-cluster) sections are both using `namespace: kcm-system` for a child cluster to connect to a regional cluster easily.

   If you plan to have multiple tenants/namespaces in the management cluster, please note they are isolated by default: a child cluster in `namespace: tenantA` will be able to connect to a regional cluster in `namespace: tenantA` only.

   If you want to allow a child cluster in one namespace to connect to a regional cluster in another namespace, enable the `crossNamespace` value in the `kof-values.yaml` file:

   crossNamespace

   ```
   kof-mothership:
     values:
       kcm:
         kof:
           operator:
             crossNamespace: true
   ```

1. Check the high-level [default values](https://github.com/k0rdent/kof/blob/v1.10.0/charts/kof/values.yaml) of the `kof` umbrella chart, and more detailed default values of other [charts](https://github.com/k0rdent/kof/tree/v1.10.0/charts), to customize your `kof-values.yaml` file where needed, for example:

   To enable the Regionless setup:

   Append the values from the [Regionless](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#regionless) section now.

   Self-signed / insecure TLS:

   ```
   tls:
     selfSigned: true
     insecureSkipVerify: true
   ```

   If your management cluster does not have [metrics-server](https://kubernetes-sigs.github.io/metrics-server/):

   E.g. [k0s](https://k0sproject.io/) provides it, [kind](https://kind.sigs.k8s.io/) does not, but you can install it:

   ```
   kof-mothership:
     values:
       metrics-server:
         enabled: true
         args:
           - --kubelet-insecure-tls
   ```

   If your regional clusters already have `cert-manager` and `envoy-gateway`, disable them in KOF:

   ```
   kof-regional:
     values:
       cert-manager:
         enabled: false
       envoy-gateway:
         enabled: false
   ```

   To customize storage for all regional clusters at once now:

   ```
   kof-regional:
     values:
       storage:
         # ...
   ```

   For example, if all your regional clusters will use OpenStack, you may set the OpenStack-specific values described in step 10 of the [Regional Cluster](#regional-cluster) section under the `storage:` key here.

   See also the [KOF Retention and Replication](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-retention/index.md) guide.

   To customize collectors for all child clusters at once now:

   ```
   kof-child:
     values:
       collectors:
         collectors:
           # ...
   ```

   Note: the first `collectors` key is to reference the subchart, and the second `collectors` key is part of its [values](https://github.com/k0rdent/kof/blob/v1.10.0/charts/kof-collectors/values.yaml).

   Check the [examples of OpenTelemetry collectors custom configuration](https://github.com/k0rdent/kof/blob/v1.10.0/docs/collectors.md#example).

1. If you're upgrading KOF from an earlier version, check the [Upgrading KOF](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/index.md) guide.

1. Using Gateway API instead of deprecated Nginx Ingress

   Both `ingress` and `gateway` are **disabled** by default in the `kof-mothership` chart. For regional clusters, `gateway` is **enabled** by default in `kof-regional`.

   If `ingress-nginx` is already installed on your management cluster, uninstall it first, then install a Gateway API implementation of your choice (e.g. [Envoy Gateway](https://gateway.envoyproxy.io/)).

1. Install the KOF umbrella chart, which orchestrates the installation of operators, mothership, and shared config for all regional and child clusters:

   ```
   helm upgrade -i --reset-values \
     --create-namespace -n kof kof \
     -f kof-values.yaml \
     oci://ghcr.io/k0rdent/kof/charts/kof \
     --version 1.10.0
   ```

   Please use helm v3 [for now](https://github.com/k0rdent/kof/issues/1121).

   The chart uses FluxCD to manage sequential deployment of all KOF components.

1. Wait for all HelmReleases to be ready:

   ```
   kubectl wait --for=condition=Ready helmreleases --all -n kof --timeout=10m
   kubectl get helmreleases -n kof
   ```

1. Wait for all pods to show that they're `Running`:

   ```
   kubectl get pod -n kof
   ```

1. Check options to store metrics of the management cluster in the [Storing KOF data](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/index.md) guide.

## Regional Cluster

If you have not applied the [Regionless](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#regionless) setup option, you need one or more regional clusters.

Note

To use the similarly named [KCM Regional Clusters](https://docs.k0rdent.io/v1.13.0/admin/regional-clusters/index.md) with KOF, please apply the [KCM Region With KOF](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-kcm-region/index.md) guide on top of the steps below.

To install KOF on the regional cluster, apply this example for AWS, or use it as a reference:

1. Set your KOF variables using your own values:

   ```
   REGION=us-east-2
   REGIONAL_CLUSTER_NAME=aws-$REGION
   ADMIN_EMAIL=$(git config user.email)
   echo "$REGION, $REGIONAL_CLUSTER_NAME, $ADMIN_EMAIL"
   ```

   If you have not applied the [Istio](#istio) section, set the `REGIONAL_DOMAIN` too, using your own domain:

   ```
   REGIONAL_DOMAIN=$REGIONAL_CLUSTER_NAME.kof.example.com
   echo "$REGIONAL_DOMAIN"
   ```

1. Use the up-to-date `ClusterTemplate`, as in:

   ```
   kubectl get clustertemplate -n kcm-system | grep aws
   TEMPLATE=aws-standalone-cp-1-0-43
   ```

1. Compose the regional `ClusterDeployment`. Examples by cloud provider:

   AWS

   ```
   cat >regional-cluster.yaml <<EOF
   apiVersion: k0rdent.mirantis.com/v1beta1
   kind: ClusterDeployment
   metadata:
     name: $REGIONAL_CLUSTER_NAME
     namespace: kcm-system
     labels:
       k0rdent.mirantis.com/kof-cluster-role: regional
       k0rdent.mirantis.com/kof-version: 1.10.0
   spec:
     template: $TEMPLATE
     credential: aws-cluster-identity-cred
     cleanupOnDeletion: true
     config:
       clusterIdentity:
         name: aws-cluster-identity
         namespace: kcm-system
       clusterAnnotations:
         k0rdent.mirantis.com/kof-regional-domain: $REGIONAL_DOMAIN
         k0rdent.mirantis.com/kof-cert-email: $ADMIN_EMAIL
         k0rdent.mirantis.com/kof-ingress-nginx-values: |
           controller:
             name: $REGIONAL_CLUSTER_NAME
       region: $REGION
       controlPlaneNumber: 1
       controlPlane:
         instanceType: t3.large
       workersNumber: 3
       worker:
         instanceType: t3.xlarge
   EOF
   ```

   Azure

   ```
   AZURE_SUBSCRIPTION_ID=$(az account show --query id -o tsv)
   echo "AZURE_SUBSCRIPTION_ID=$AZURE_SUBSCRIPTION_ID"

   cat >regional-cluster.yaml <<EOF
   apiVersion: k0rdent.mirantis.com/v1beta1
   kind: ClusterDeployment
   metadata:
     name: $REGIONAL_CLUSTER_NAME
     namespace: kcm-system
     labels:
       k0rdent.mirantis.com/kof-cluster-role: regional
       k0rdent.mirantis.com/kof-version: 1.10.0
   spec:
     template: $TEMPLATE
     credential: azure-cluster-identity-cred
     cleanupOnDeletion: true
     config:
       clusterIdentity:
         name: azure-cluster-identity
         namespace: kcm-system
       clusterAnnotations:
         k0rdent.mirantis.com/kof-regional-domain: $REGIONAL_DOMAIN
         k0rdent.mirantis.com/kof-cert-email: $ADMIN_EMAIL
         k0rdent.mirantis.com/kof-ingress-nginx-values: |
           controller:
             name: $REGIONAL_CLUSTER_NAME
       subscriptionID: $AZURE_SUBSCRIPTION_ID
       location: $REGION
       controlPlaneNumber: 1
       controlPlane:
         vmSize: Standard_A4_v2
       workersNumber: 3
       worker:
         vmSize: Standard_A4_v2
   EOF
   ```

   OpenStack

   ```
   FLAVOR=m1.large
   IMAGE=ubuntu-24.04-x86_64

   cat >regional-cluster.yaml <<EOF
   apiVersion: k0rdent.mirantis.com/v1beta1
   kind: ClusterDeployment
   metadata:
     name: $REGIONAL_CLUSTER_NAME
     namespace: kcm-system
     labels:
       k0rdent.mirantis.com/kof-cluster-role: regional
       k0rdent.mirantis.com/kof-version: 1.10.0
   spec:
     template: $TEMPLATE
     credential: openstack-cluster-identity-cred
     cleanupOnDeletion: true
     config:
       identityRef:
         cloudName: openstack
         region: $REGION
       clusterAnnotations:
         k0rdent.mirantis.com/kof-regional-domain: $REGIONAL_DOMAIN
         k0rdent.mirantis.com/kof-cert-email: $ADMIN_EMAIL
         k0rdent.mirantis.com/kof-ingress-nginx-values: |
           controller:
             name: $REGIONAL_CLUSTER_NAME
       controlPlaneNumber: 1
       controlPlane:
         flavor: $FLAVOR
         image:
           filter:
             name: $IMAGE
       workersNumber: 1
       worker:
         flavor: $FLAVOR
         image:
           filter:
             name: $IMAGE
   EOF
   ```

   - For on-demand upgrade: set `k0rdent.mirantis.com/kof-version` label here.
   - For auto-upgrade: set `autoUpgrade: true` in `kof-values.yaml`.

1. If you've applied the [DNS auto-config](#dns-auto-config) section, add it to the `.metadata.labels` in the `regional-cluster.yaml` file. Examples by cloud provider:

   AWS

   ```
   k0rdent.mirantis.com/kof-aws-dns-secrets: "true"
   ```

   Azure

   ```
   k0rdent.mirantis.com/kof-azure-dns-secrets: "true"
   ```

   OpenStack

   ```
   k0rdent.mirantis.com/kof-openstack-dns-secrets: "true"
   ```

   See also "OpenStack extra requirement for DNS auto-config" on step 10.

1. If you've applied the [Istio](#istio) section, update the `regional-cluster.yaml` file:

   Istio

   - Add these labels:

     ```
     metadata:
       labels:
         k0rdent.mirantis.com/istio-role: member
         k0rdent.mirantis.com/istio-gateway: "true"
     ```

   - Delete these clusterAnnotations:

     ```
     spec:
       config:
         clusterAnnotations:
           k0rdent.mirantis.com/kof-regional-domain: $REGIONAL_DOMAIN
           k0rdent.mirantis.com/kof-cert-email: $ADMIN_EMAIL
     ```

1. This `ClusterDeployment` uses propagation of its `.metadata.labels` to the resulting `Cluster` because there are no `.spec.config.clusterLabels` here. If you add them, please copy `.metadata.labels` as well.

1. The `aws-standalone-cp` template provides the [default storage class](https://kubernetes.io/docs/concepts/storage/storage-classes/#default-storageclass) `ebs-csi-default-sc` for AWS. The [k0rdent quickstart guide](https://docs.k0rdent.io/v1.13.0/quickstarts/quickstart-2-azure/#create-the-configmap-resource-template-object) provides the default storage class `managed-csi` for Azure. If you want to use a non-default storage class, add it to the `regional-cluster.yaml` file in the `.spec.config.clusterAnnotations`:

   ```
   k0rdent.mirantis.com/kof-storage-class: <EXAMPLE_STORAGE_CLASS>
   ```

1. The `kof-operator` creates and configures `PromxyServerGroup` and `GrafanaDatasource` (if [enabled](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-grafana/index.md)) [automatically](https://github.com/k0rdent/kof/blob/v1.10.0/kof-operator/internal/controller/clusterdeployment_kof_cluster_role.go). It uses the endpoints listed below by default. If you want to disable the built-in metrics, logs, and traces to use your own existing instances instead, add custom endpoints to the `regional-cluster.yaml` file in the `.spec.config.clusterAnnotations`:

   Endpoints

   ```
   k0rdent.mirantis.com/kof-write-metrics-endpoint: https://vmauth.$REGIONAL_DOMAIN/vm/insert/0/prometheus/api/v1/write
   k0rdent.mirantis.com/kof-read-metrics-endpoint: https://vmauth.$REGIONAL_DOMAIN/vm/select/0/prometheus
   k0rdent.mirantis.com/kof-write-logs-endpoint: https://vmauth.$REGIONAL_DOMAIN/vli/insert/opentelemetry/v1/logs
   k0rdent.mirantis.com/kof-read-logs-endpoint: https://vmauth.$REGIONAL_DOMAIN/vls
   k0rdent.mirantis.com/kof-write-traces-endpoint: https://vmauth.$REGIONAL_DOMAIN/vti/insert/opentelemetry/v1/traces
   k0rdent.mirantis.com/kof-read-traces-endpoint: https://vmauth.$REGIONAL_DOMAIN/vts/select/jaeger
   ```

   If you've applied the [Istio](#istio) section, default endpoints are:

   ```
   k0rdent.mirantis.com/kof-write-metrics-endpoint: http://$REGIONAL_CLUSTER_NAME-vmauth:8427/vm/insert/0/prometheus/api/v1/write
   k0rdent.mirantis.com/kof-read-metrics-endpoint: http://$REGIONAL_CLUSTER_NAME-vmauth:8427/vm/select/0/prometheus
   k0rdent.mirantis.com/kof-write-logs-endpoint: http://$REGIONAL_CLUSTER_NAME-vmauth:8427/vli/insert/opentelemetry/v1/logs
   k0rdent.mirantis.com/kof-read-logs-endpoint: http://$REGIONAL_CLUSTER_NAME-vmauth:8427/vls
   k0rdent.mirantis.com/kof-write-traces-endpoint: http://$REGIONAL_CLUSTER_NAME-vmauth:8427/vti/insert/opentelemetry/v1/traces
   k0rdent.mirantis.com/kof-read-traces-endpoint: http://$REGIONAL_CLUSTER_NAME-vmauth:8427/vts/select/jaeger
   ```

   If you want to skip creation of the regional cluster completely, but still let child clusters discover your custom endpoints, you may create a regional `ConfigMap` instead of a regional `ClusterDeployment`:

   Regional ConfigMap

   ```
   cat >regional-configmap.yaml <<EOF
   apiVersion: v1
   kind: ConfigMap
   metadata:
     name: $REGIONAL_CLUSTER_NAME
     namespace: kcm-system
     labels:
       k0rdent.mirantis.com/kof-cluster-role: regional
   data:
     regional_cluster_name: $REGIONAL_CLUSTER_NAME
     regional_cluster_namespace: kcm-system
     regional_cluster_cloud: aws
     aws_region: $REGION
     azure_location: ""
     openstack_region: ""
     vsphere_datacenter: ""
     istio_role: ""
     kof_http_config: ""
     write_metrics_endpoint: https://vmauth.$REGIONAL_DOMAIN/vm/insert/0/prometheus/api/v1/write
     read_metrics_endpoint: https://vmauth.$REGIONAL_DOMAIN/vm/select/0/prometheus
     write_logs_endpoint: https://vmauth.$REGIONAL_DOMAIN/vli/insert/opentelemetry/v1/logs
     read_logs_endpoint: https://vmauth.$REGIONAL_DOMAIN/vls
     write_traces_endpoint: https://vmauth.$REGIONAL_DOMAIN/vti/insert/opentelemetry/v1/traces
   EOF

   cat regional-configmap.yaml
   kubectl apply -f regional-configmap.yaml
   ```

   Note that a similar `ConfigMap` is generated automatically from a regional `ClusterDeployment` too.

1. If you need a custom http client configuration for `PromxyServerGroup`, add it to the `regional-cluster.yaml` file in the `.metadata.annotations`:

   Custom http client configuration

   ```
   k0rdent.mirantis.com/kof-http-config: '{"dial_timeout": "10s", "tls_config": {"insecure_skip_verify": true}}'
   ```

1. `MultiClusterService` named [kof-regional-cluster](https://github.com/k0rdent/kof/blob/v1.10.0/charts/kof-regional/templates/regional-multi-cluster-service.yaml) configure and install `cert-manager`, `envoy-gateway` or `ingress-nginx`, `kof-operators`, `victoria-metrics-operator`, `kof-storage`, and `kof-collectors` charts automatically.

   To pass any custom [values](https://github.com/k0rdent/kof/blob/v1.10.0/charts/kof-storage/values.yaml) to the `kof-storage` chart or its subcharts, such as [victoria-logs-cluster](https://docs.victoriametrics.com/helm/victorialogs-cluster/#parameters), add them to the `regional-cluster.yaml` file in the `.spec.config.clusterAnnotations`. Examples:

   VictoriaLogs vlinsert replicaCount

   ```
   k0rdent.mirantis.com/kof-storage-values: |
     victoria-logs-cluster:
       vlinsert:
         replicaCount: 2
   ```

   See also the [KOF Retention and Replication](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-retention/index.md) guide.

   OpenStack extra requirement for DNS auto-config

   ```
   k0rdent.mirantis.com/kof-storage-values: |
     external-dns:
       provider:
         name: webhook
         webhook:
           image:
             repository: ghcr.io/inovex/external-dns-openstack-webhook
             tag: 1.1.0
           extraVolumeMounts:
             - name: oscloudsyaml
               mountPath: /etc/openstack/
       extraVolumeMounts: null
       extraVolumes:
         - name: oscloudsyaml
           secret:
             secretName: external-dns-openstack-credentials
   ```

   OpenCost for OpenStack and other unsupported providers

   Workaround for [opencost/opencost issue #2925](https://github.com/opencost/opencost/issues/2925) to avoid `Error getting LoadBalancer cost: strconv.ParseFloat: parsing "": invalid syntax`:

   ```
   k0rdent.mirantis.com/kof-collectors-values: |
     opencost:
       opencost:
         customPricing:
           enabled: true
           costModel:
             firstFiveForwardingRulesCost: 0
             additionalForwardingRuleCost: 0
             LBIngressDataCost: 0
   ```

   Please also consider configuring cost of [default](https://github.com/opencost/opencost-helm-chart/blob/opencost-2.4.0/charts/opencost/values.yaml#L329-L339) and [advanced](https://github.com/opencost/opencost/blob/v1.118.0/pkg/cloud/models/models.go#L121-L198) resources.

1. Verify and apply the Regional `ClusterDeployment`:

   ```
   cat regional-cluster.yaml
   ```

   ```
   kubectl apply -f regional-cluster.yaml
   ```

1. Wait for the `ClusterDeployment` to become Ready:

   ```
   kubectl wait --for=condition=Ready --timeout=20m \
     cld -n kcm-system $REGIONAL_CLUSTER_NAME
   ```

## Child Cluster

Note

To use the new [KCM Regional Clusters](https://docs.k0rdent.io/v1.13.0/admin/regional-clusters/index.md) with KOF, please apply the [KCM Region With KOF](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-kcm-region/index.md) guide on top of the steps below.

To install KOF on the actual cluster to be monitored, apply this example for AWS, or use it as a reference:

1. Ensure you still have the variables set in the [Regional Cluster](#regional-cluster) section, and set your own value for the `CHILD_CLUSTER_NAME` variable:

   ```
   CHILD_CLUSTER_NAME=$REGIONAL_CLUSTER_NAME-child1
   echo "$CHILD_CLUSTER_NAME"
   ```

1. Use the up-to-date `ClusterTemplate`, as in:

   ```
   kubectl get clustertemplate -n kcm-system | grep aws
   TEMPLATE=aws-standalone-cp-1-0-43
   ```

1. Compose the child `ClusterDeployment`. Examples by cloud provider:

   AWS

   ```
   cat >child-cluster.yaml <<EOF
   apiVersion: k0rdent.mirantis.com/v1beta1
   kind: ClusterDeployment
   metadata:
     name: $CHILD_CLUSTER_NAME
     namespace: kcm-system
     labels:
       k0rdent.mirantis.com/kof-cluster-role: child
       k0rdent.mirantis.com/kof-version: 1.10.0
   spec:
     template: $TEMPLATE
     credential: aws-cluster-identity-cred
     cleanupOnDeletion: true
     config:
       clusterIdentity:
         name: aws-cluster-identity
         namespace: kcm-system
       region: $REGION
       controlPlaneNumber: 1
       controlPlane:
         instanceType: t3.large
       workersNumber: 3
       worker:
         instanceType: t3.medium
   EOF
   ```

   Azure

   ```
   AZURE_SUBSCRIPTION_ID=$(az account show --query id -o tsv)
   echo "AZURE_SUBSCRIPTION_ID=$AZURE_SUBSCRIPTION_ID"

   cat >child-cluster.yaml <<EOF
   apiVersion: k0rdent.mirantis.com/v1beta1
   kind: ClusterDeployment
   metadata:
     name: $CHILD_CLUSTER_NAME
     namespace: kcm-system
     labels:
       k0rdent.mirantis.com/kof-cluster-role: child
       k0rdent.mirantis.com/kof-version: 1.10.0
   spec:
     template: $TEMPLATE
     credential: azure-cluster-identity-cred
     cleanupOnDeletion: true
     config:
       clusterIdentity:
         name: azure-cluster-identity
         namespace: kcm-system
       subscriptionID: $AZURE_SUBSCRIPTION_ID
       location: $REGION
       controlPlaneNumber: 1
       controlPlane:
         vmSize: Standard_A4_v2
       workersNumber: 3
       worker:
         vmSize: Standard_A4_v2
   EOF
   ```

   OpenStack

   ```
   FLAVOR=m1.large
   IMAGE=ubuntu-24.04-x86_64

   cat >regional-cluster.yaml <<EOF
   apiVersion: k0rdent.mirantis.com/v1beta1
   kind: ClusterDeployment
   metadata:
     name: $CHILD_CLUSTER_NAME
     namespace: kcm-system
     labels:
       k0rdent.mirantis.com/kof-cluster-role: child
       k0rdent.mirantis.com/kof-version: 1.10.0
   spec:
     template: $TEMPLATE
     credential: openstack-cluster-identity-cred
     cleanupOnDeletion: true
     config:
       identityRef:
         cloudName: openstack
         region: $REGION
       controlPlaneNumber: 1
       controlPlane:
         flavor: $FLAVOR
         image:
           filter:
             name: $IMAGE
       workersNumber: 1
       worker:
         flavor: $FLAVOR
         image:
           filter:
             name: $IMAGE
   EOF
   ```

   - For on-demand upgrade: set `k0rdent.mirantis.com/kof-version` label here.
   - For auto-upgrade: set `autoUpgrade: true` in `kof-values.yaml`.

1. If you've applied the [Istio](#istio) section, update the `child-cluster.yaml` file:

   Istio

   Add this label:

   ```
   metadata:
     labels:
       k0rdent.mirantis.com/istio-role: member
   ```

   There is no need to create a gateway in the child cluster using the `k0rdent.mirantis.com/istio-gateway: "true"` label. The child cluster uses the gateway in the regional cluster to [store KOF data](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/index.md).

1. This `ClusterDeployment` uses propagation of its `.metadata.labels` to the resulting `Cluster` because there are no `.spec.config.clusterLabels` here. If you add them, please copy `.metadata.labels` as well.

1. The `kof-operator` [discovers](https://github.com/k0rdent/kof/blob/v1.10.0/kof-operator/internal/controller/clusterdeployment_kof_cluster_role.go) the regional cluster by the location of the child cluster. If you have more than one regional cluster in the same AWS region / Azure location / etc., and you want to connect the child cluster to specific regional cluster, add this regional cluster name to the `child-cluster.yaml` file in the `.metadata.labels`:

   ```
   k0rdent.mirantis.com/kof-regional-cluster-name: $REGIONAL_CLUSTER_NAME
   ```

   If you've enabled the `crossNamespace` value, specify the namespace too, for example:

   ```
   k0rdent.mirantis.com/kof-regional-cluster-namespace: kcm-system
   ```

1. `MultiClusterService` named [kof-child-cluster](https://github.com/k0rdent/kof/blob/v1.10.0/charts/kof-child/templates/child-multi-cluster-service.yaml) configures and installs `cert-manager`, `kof-operators`, and `kof-collectors` charts automatically.

   To pass any custom [values](https://github.com/k0rdent/kof/blob/v1.10.0/charts/kof-collectors/values.yaml) to the `kof-collectors` chart or its subcharts, such as [opencost](https://github.com/opencost/opencost-helm-chart/blob/main/charts/opencost/README.md#values), add them to the `child-cluster.yaml` file in the `.spec.config.clusterAnnotations`. Example:

   OpenCost replicas

   ```
   k0rdent.mirantis.com/kof-collectors-values: |
     opencost:
       opencost:
         exporter:
           replicas: 2
   ```

   Note: the first `opencost` key is to reference the subchart, and the second `opencost` key is part of its [values](https://github.com/opencost/opencost-helm-chart/blob/main/charts/opencost/README.md#values).

   OpenCost for OpenStack and other unsupported providers

   Workaround for [opencost/opencost issue #2925](https://github.com/opencost/opencost/issues/2925) to avoid `Error getting LoadBalancer cost: strconv.ParseFloat: parsing "": invalid syntax`:

   ```
   k0rdent.mirantis.com/kof-collectors-values: |
     opencost:
       opencost:
         customPricing:
           enabled: true
           costModel:
             firstFiveForwardingRulesCost: 0
             additionalForwardingRuleCost: 0
             LBIngressDataCost: 0
   ```

   Please also consider configuring cost of [default](https://github.com/opencost/opencost-helm-chart/blob/opencost-2.4.0/charts/opencost/values.yaml#L329-L339) and [advanced](https://github.com/opencost/opencost/blob/v1.118.0/pkg/cloud/models/models.go#L121-L198) resources.

1. Verify and apply the `ClusterDeployment`:

   ```
   cat child-cluster.yaml
   ```

   ```
   kubectl apply -f child-cluster.yaml
   ```

1. Wait for the `ClusterDeployment` to become Ready:

   ```
   kubectl wait --for=condition=Ready --timeout=20m \
     cld -n kcm-system $CHILD_CLUSTER_NAME
   ```

Now that you have installed KOF, please [verify it](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/index.md).
