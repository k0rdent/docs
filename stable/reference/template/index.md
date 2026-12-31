# The Templates system

By default, k0rdent delivers a set of default `ProviderTemplate`, `ClusterTemplate` and `ServiceTemplate` objects:

- `ProviderTemplate` The template containing the configuration of the provider (for example, k0smotron or AWS). These are cluster-scoped.
- `ClusterTemplate` The template containing the configuration of the cluster objects. These are namespace-scoped.
- `ServiceTemplate` The template containing the configuration of the service to be installed on the cluster deployment. These are namespace-scoped.

All Templates are immutable, so if you want to change something about a cluster that has been deployed, you have to apply a whole new template. You can also build your own templates and use them for deployment along with the templates shipped with k0rdent.

## Template Naming Convention

The templates can have any name. However, since they are immutable, we have adopted a naming convention that includes semantic versioning in the name, as in `template-<major>-<minor>-<patch>`. Below are some examples for each of the templates.

Example

An example of a `ProviderTemplate` with its status.

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ProviderTemplate
metadata:
  name: cluster-api-1-13-0
spec:
  helm:
    chartSpec:
      chart: cluster-api
      interval: 10m0s
      reconcileStrategy: ChartVersion
      sourceRef:
        kind: HelmRepository
        name: k0rdent-catalog
      version: 1.13.0
status:
  capiContracts:
    v1alpha3: ""
    v1alpha4: ""
    v1beta1: ""
  chartRef:
    kind: HelmChart
    name: cluster-api-0-0-4
    namespace: kcm-system
  config:
    config: {}
    configSecret:
      create: false
      name: ""
      namespace: ""
  description: A Helm chart for Cluster API core components
  observedGeneration: 1
  valid: true
```

Example

An example of a `ClusterTemplate` with its status.

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ClusterTemplate
metadata:
  name: aws-standalone-cp-1-0-43
  namespace: kcm-system
spec:
  helm:
    chartSpec:
      chart: aws-standalone-cp
      interval: 10m0s
      reconcileStrategy: ChartVersion
      sourceRef:
        kind: HelmRepository
        name: k0rdent-catalog
      version: 1.13.0
status:
  chartRef:
    kind: HelmChart
    name: aws-standalone-cp-1-0-43
    namespace: kcm-system
  config:
    bastion:
      allowedCIDRBlocks: []
      ami: ""
      disableIngressRules: false
      enabled: false
      instanceType: t2.micro
    clusterIdentity:
      kind: AWSClusterStaticIdentity
      name: ""
    clusterNetwork:
      pods:
        cidrBlocks:
        - 10.244.0.0/16
      services:
        cidrBlocks:
        - 10.96.0.0/12
    controlPlane:
      amiID: ""
      iamInstanceProfile: control-plane.cluster-api-provider-aws.sigs.k8s.io
      imageLookup:
        baseOS: ""
        format: amzn2-ami-hvm*-gp2
        org: "137112412989"
      instanceType: ""
      rootVolumeSize: 8
    controlPlaneNumber: 3
    extensions:
      chartRepository: ""
      imageRepository: ""
    k0s:
      version: v1.31.1+k0s.1
    publicIP: false
    region: ""
    sshKeyName: ""
    worker:
      amiID: ""
      iamInstanceProfile: control-plane.cluster-api-provider-aws.sigs.k8s.io
      imageLookup:
        baseOS: ""
        format: amzn2-ami-hvm*-gp2
        org: "137112412989"
      instanceType: ""
      rootVolumeSize: 8
    workersNumber: 2
  description: 'An kcm template to deploy a k0s cluster on AWS with bootstrapped control
    plane nodes. '
  observedGeneration: 1
  providerContracts:
    bootstrap-k0smotron: v1beta1
    control-plane-k0smotron: v1beta1
    infrastructure-aws: v1beta2
  providers:
  - bootstrap-k0smotron
  - control-plane-k0smotron
  - infrastructure-aws
  valid: true
```

Example

An example of a `ServiceTemplate` with its status.

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ServiceTemplate
metadata:
  name: kyverno-3-2-6
  namespace: kcm-system
spec:
  helm:
    chartSpec:
      chart: kyverno
      interval: 10m0s
      reconcileStrategy: ChartVersion
      sourceRef:
        kind: HelmRepository
        name: k0rdent-catalog
      version: 3.2.6
status:
  chartRef:
    kind: HelmChart
    name: kyverno-3-2-6
    namespace: kcm-system
  description: A Helm chart to refer the official kyverno helm chart
  observedGeneration: 1
  valid: true
```

## Template Life Cycle Management

Cluster and Service Templates can be delivered to target namespaces using the `AccessManagement`, `ClusterTemplateChain` and `ServiceTemplateChain` objects. The `AccessManagement` object contains the list of access rules to apply. Each access rule contains the namespaces' definition for delivering templates into and the template chains to deliver, listed as `resources` entries of `kind: ClusterTemplateChain` or `kind: ServiceTemplateChain`. Each `ClusterTemplateChain` and `ServiceTemplateChain` contains the supported templates and the upgrade sequences for them.

Info

The KCM controller copies the specified in the `.spec.accessRules` field objects from the **system namespace** (defaults to `kcm-system`).

The example of `ClusterTemplate` Management:

1. Create a `ClusterTemplateChain` object in the system namespace (defaults to `kcm-system`). Properly configure the list of `.spec.supportedTemplates[].availableUpgrades` for the specified `ClusterTemplate` if you want to allow upgrading. For example:

   ```
   apiVersion: k0rdent.mirantis.com/v1beta1
   kind: ClusterTemplateChain
   metadata:
     name: aws
     namespace: kcm-system
   spec:
     supportedTemplates:
       - name: aws-standalone-cp-0-0-2
         availableUpgrades:
           - name: aws-standalone-cp-1-0-43
       - name: aws-standalone-cp-1-0-43
   ```

1. Edit the `AccessManagement` object and configure the `.spec.accessRules`. For example, to apply all templates and upgrade sequences defined in the `aws` `ClusterTemplateChain` to the `default` namespace, add the following `accessRule`:

   ```
   spec:
     accessRules:
     - targetNamespaces:
         list:
           - default
       resources:
       - kind: ClusterTemplateChain
         names:
           - aws
   ```

   Note

   The previous configuration format, which lists chain names in the `clusterTemplateChains` and `serviceTemplateChains` fields of an access rule, is deprecated but still supported for backward compatibility. For details, see [Access Management Resource](https://docs.k0rdent.io/v1.13.0/admin/access/accessmanagement/#backward-compatibility).

The kcm controllers will deliver all the `ClusterTemplate` objects across the target namespaces. As a result, the following new objects should be created:

- `ClusterTemplateChain` `default/aws`
- `ClusterTemplate` `default/aws-standalone-cp-0-0-2`
- `ClusterTemplate` `default/aws-standalone-cp-1-0-43` (available for the upgrade from `aws-standalone-cp-0-0-2`)

Note

1. The target `ClusterTemplate` defined as being available for the upgrade should reference the same helm chart name as the source `ClusterTemplate`. Otherwise, after the upgrade is triggered, the cluster will be removed and then recreated from scratch, even if the objects in the helm chart are the same.
1. The target template should not affect immutable fields or any other incompatible internal objects upgrades, otherwise the upgrade will fail.

- [Removing predefined templates](https://docs.k0rdent.io/v1.13.0/reference/template/template-predefined/index.md)
- [Bring-your-own (BYO) templates](https://docs.k0rdent.io/v1.13.0/reference/template/template-byo/index.md)
- [Templates for Amazon Web Services](https://docs.k0rdent.io/v1.13.0/reference/template/template-aws/index.md)
- [Templates for Azure](https://docs.k0rdent.io/v1.13.0/reference/template/template-azure/index.md)
- [Templates for Google Cloud Platform](https://docs.k0rdent.io/v1.13.0/reference/template/template-gcp/index.md)
- [Templates for OpenStack](https://docs.k0rdent.io/v1.13.0/reference/template/template-openstack/index.md)
- [Templates for vSphere](https://docs.k0rdent.io/v1.13.0/reference/template/template-vsphere/index.md)
- [Templates for Remote deployments using SSH](https://docs.k0rdent.io/v1.13.0/reference/template/template-remote/index.md)
- [Templates for KubeVirt](https://docs.k0rdent.io/v1.13.0/reference/template/template-kubevirt/index.md)
