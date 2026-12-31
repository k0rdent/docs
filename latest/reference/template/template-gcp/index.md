# GCP template parameters

## Common ClusterDeployment parameters

- `controlPlaneNumber` (number): The number of the control plane nodes (or pods for the hosted cluster). Not available for the GKE cluster template.
- `workersNumber` (number): The number of the worker nodes. For GKE clusters this parameter should be divisible by the number of zones in `machines.nodeLocations`. If `nodeLocations` is not specified, must be divisible by the number of zones in this region (default: `3`).
- `clusterNetwork.apiServerPort` (number): The port the API Server should bind to. Not available for the GKE cluster template.
- `clusterNetwork.pods.cidrBlocks` (array): A list of CIDR blocks from which Pod networks are allocated.
- `clusterNetwork.services.cidrBlocks` (array): A list of CIDR blocks from which service VIPs are allocated.
- `clusterLabels` (object): Labels to apply to the `Cluster` object.
- `clusterAnnotations` (object): Annotations to apply to the `Cluster` object.

## GCP Cluster parameters

The following parameters are available for standalone and hosted cluster templates:

- `project` (string): The name of the project in which to deploy the cluster.
- `region` (string): The GCP Region in which the cluster lives.
- `network.name` (string): The name of an existing GCP network or a new network to be created by Cluster API Provider GCP.
- `network.mtu` (number): Maximum Transmission Unit in bytes.
- `additionalLabels` (object): Additional set of labels to add to all the GCP resources.

### GCP Machines parameters

The following parameters are available for `controlPlane` (for standalone cluster template) and `worker` (for standalone and hosted cluster templates) machines (for example, `controlPlane.instanceType`):

- `instanceType` (string): The type of instance to create.
- `subnet` (string): A reference to the subnetwork to use for this instance.
- `providerID` (string): The unique identifier as specified by the cloud provider.
- `imageFamily` (string): The full reference to a valid image family to be used for this machine.
- `image` (string): The full reference to a valid image to be used for this machine. Takes precedence over imageFamily.
- `additionalLabels` (object): Additional set of labels to add to an instance.
- `publicIP` (boolean): Specifies whether the instance should get a public IP.
- `additionalNetworkTags` (array): A list of network tags that should be applied to the instance.
- `rootDeviceSize` (number): The size of the root volume in GB.
- `rootDeviceType` (string): The type of the root volume. One of: `pd-standard`,`pd-ssd`,`pd-balanced`,`hyperdisk-balanced`.
- `serviceAccount.email` (string): Email address of the service account.
- `serviceAccount.scopes` (array): The list of scopes to be made available for this service account.
- `ipForwarding` (string): Allows this instance to send and receive packets with non-matching destination or source IPs. One of: `Enabled`,`Disabled`.

### K0s Parameters

- `k0s.version` (string): K0s version.
- `k0s.api.extraArgs` (object): Map of key-values (strings) for any extra arguments to pass down to the Kubernetes API server process.
- `k0s.arch` (string): Defines the K0s Arch in its download URL. Available if [global.k0sURL](https://docs.k0rdent.io/v1.13.0/appendix/appendix-extend-mgmt/#configuring-a-global-k0s-url) is set. Possible values: `"amd64"` (default), `"arm64"`, `"arm"`.
- `k0s.cpArgs` only standalone (array of strings): A list of extra arguments to be passed to k0s controller. See: <https://docs.k0sproject.io/stable/cli/k0s_controller>.
- `k0s.workerArgs` (array of strings): A list of extra arguments for configuring the k0s worker node. See: <https://docs.k0sproject.io/stable/cli/k0s_worker>.

### K0smotron Parameters

Available for the hosted cluster template only.

- `k0smotron.service.type` (string): An ingress method for a service. One of: `ClusterIP`, `NodePort`, `LoadBalancer`. Defaults to: `LoadBalancer`.
- `k0smotron.service.apiPort` (number): The Kubernetes API port. If empty, K0smotron will pick it automatically.
- `k0smotron.service.konnectivityPort` (number): The Konnectivity port. If empty, K0smotron will pick it automatically.
- `k0smotron.controllerPlaneFlags` (array of strings): The `controllerPlaneFlags` parameter enables you to configure additional flags for the k0s control plane and to override existing flags. The default flags are kept unless they are explicitly overriden. Flags with arguments must be specified as a single string, such as `--some-flag=argument`.

### Etcd encryption at rest for hosted and standalone templates

To enable Kubernetes API encryption at rest, configure these parameters under `.spec.config.encryption`:

- `automaticReload` (boolean): Enables `kube-apiserver` automatic reload for the encryption provider config (default: `true`).
- `configSecret.name` (string): Name of the Secret containing `EncryptionConfiguration`.
- `configSecret.key` (string): Secret data key with `EncryptionConfiguration` YAML (default: `config`).
- `configSecret.hash` (string): Optional hash suffix for the mounted file name. If empty, it is calculated automatically from the Secret data using Helm `lookup`.

The controller configures `kube-apiserver` with:

- `--encryption-provider-config=<path>`
- `--encryption-provider-config-automatic-reload=true` (when `automaticReload=true`)

Hash calculation behavior:

- If `configSecret.hash` is set, that value is used.
- If `configSecret.hash` is empty, the chart tries to calculate a hash from `Secret.data[configSecret.key]` in the `ClusterDeployment` namespace.
- If lookup cannot read the Secret during rendering, the chart falls back to `config.yaml`.

Secret placement rules:

- The Secret must exist in the same namespace as the `ClusterDeployment`.
- If `Credential.spec.region` is not set, create the Secret in the management cluster.
- If `Credential.spec.region` is set, create the Secret in the regional cluster.
- The encryption Secret is not copied automatically between management and regional clusters.

Note

Enabling encryption at rest affects newly written data. Existing etcd objects are not re-encrypted automatically and require a rewrite/migration procedure.

### Extensions parameters

- `extensions.chartRepository` (string): Custom Helm repository.
- `extensions.imageRepository` (string): Custom images’ repository.

## GKE template parameters

### GKE Cluster Parameters

- `gkeClusterName` (string): The name of the GKE cluster. If unspecified, a default name is created based on the namespace and managed control plane name.
- `project` (string): The name of the GCP project where the cluster is deployed.
- `enableAutopilot` (boolean): Indicates whether to enable Autopilot for this GKE cluster.
- `releaseChannel` (string): The release channel of the GKE cluster.
- `controlPlaneVersion` (string): **Deprecated**. Use the `version` field instead. The control plane version of the GKE cluster. Set to null or omit to let GKE select the default version. If set, must be a non-empty version string.
- `masterAuthorizedNetworksConfig` (object): Configuration options for the master authorized networks feature. If unspecified, the feature is disabled.
- `region` (string): The GCP region where the cluster is deployed.
- `location` (string): The location where the GKE cluster is created. If unspecified, the cluster is regional; otherwise, specifying a location creates a zonal cluster.
- `network.name` (string): The GCP network name.
- `network.mtu` (number): Maximum Transmission Unit (MTU) in bytes.
- `version` (string): Represents the control plane version of the GKE cluster. Set to null or omit to let GKE select the default version. If set, must be a non-empty version string.

### GKE Managed Machines Parameters

- `machines.nodePoolName` (string): The name of the GKE node pool. If unspecified, a default name is created based on the namespace and managed machine pool name.
- `machines.machineType` (string): The name of a Google Compute Engine machine type. Defaults to `e2-medium`.
- `machines.diskSizeGB` (number): The size of the disk attached to each node (in GB). The smallest allowed disk size is 10GB. If unspecified, the default disk size is 100GB.
- `machines.localSsdCount` (number,null): The number of local SSD disks attached to the node.
- `machines.scaling.enableAutoscaling` (boolean): Indicates if autoscaling is enabled for this node pool. Defaults to true.
- `machines.scaling.minCount` (number,null): The minimum number of nodes in the node pool.
- `machines.scaling.maxCount` (number,null): The maximum number of nodes in the node pool.
- `machines.scaling.locationPolicy` (string): Location policy used when scaling up a nodepool. Possible values are: `balanced` (default), `any` or `""`. Empty `""` value disables autoscaling.
- `machines.nodeLocations` (array): The list of zones where the node pool’s nodes are located.
- `machines.imageType` (string): The image type used for this node pool.
- `machines.instanceType` (string): The Compute Engine machine type.
- `machines.diskType` (string): The type of disk attached to each node.
- `machines.maxPodsPerNode` (number,null): The maximum number of pods allowed per node.
- `machines.kubernetesLabels` (object): Labels applied to the nodes of the node pool.
- `machines.kubernetesTaints` (array): Taints applied to the nodes of the node pool.
- `machines.additionalLabels` (object): Additional labels added to GCP resources managed by the provider.
- `machines.management.autoUpgrade` (boolean): Specifies if node auto-upgrade is enabled. Defaul
- `machines.management.autoRepair` (boolean): Specifies if node auto-repair is enabled.

The resulting GCP standalone `ClusterDeployment` might look something like this:

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ClusterDeployment
metadata:
  name: cluster-1
spec:
  template: gcp-standalone-cp-1-0-43
  credential: gcp-cred
  config:
    clusterLabels:
      foo: bar
    project: dev
    region: us-east4
    network:
      name: default
    controlPlane:
      instanceType: n1-standard-2
      image: projects/ubuntu-os-cloud/global/images/ubuntu-2004-focal-v20250213
      publicIP: true
      rootDeviceSize: 100
      ipForwarding: Enabled
    controlPlaneNumber: 1
    worker:
      instanceType: n1-standard-2
      image: projects/ubuntu-os-cloud/global/images/ubuntu-2004-focal-v20250213
      publicIP: true
      rootDeviceSize: 50
      ipForwarding: Enabled
    workersNumber: 1
...
```

The resulting GCP hosted `ClusterDeployment` might look something like this:

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ClusterDeployment
metadata:
  name: cluster-1
spec:
  template: gcp-hosted-cp-1-0-46
  credential: gcp-cred
  config:
    clusterAnnotations:
      foo: bar
    project: dev
    region: us-east4
    network:
      name: default
    controlPlaneNumber: 3
    worker:
      instanceType: n1-standard-2
      image: projects/ubuntu-os-cloud/global/images/ubuntu-2004-focal-v20250213
      publicIP: true
      rootDeviceSize: 50
      ipForwarding: Enabled
    workersNumber: 2
...
```

The resulting GCP GKE `ClusterDeployment` might look something like this:

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ClusterDeployment
metadata:
  name: cluster-1
spec:
  template: gcp-gke-1-0-15
  credential: gcp-cred
  propagateCredentials: false
  config:
    clusterLabels:
      env: dev
    gkeClusterName: "dev-cluster-1"
    workersNumber: 3 # Should be divisible by the number of zones in `machines.nodeLocations`. If `machines.nodeLocations` is not specified, must be divisible by the number of zones in this region (default: 3)
    project: dev
    region: us-east4
    network:
      name: default
    machines:
      diskSizeGB: 120
      scaling:
        enableAutoscaling: true
        minCount: 5
        maxCount: 25
      maxPodsPerNode: 250
...
```
