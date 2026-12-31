# AWS template parameters

## AWS AMI

For AWS, by default k0rdent looks up the AMI ID automatically, using the latest Amazon Linux 2 image.

You can override lookup parameters to search your desired image automatically or you can use a specific AMI ID directly. If both the AMI ID and lookup parameters are defined, the AMI ID will have higher precedence.

### Image lookup

To configure automatic AMI lookup, k0rdent uses three parameters:

- `.imageLookup.format` - Used directly as a value for the `name` filter (see the [describe-images filters](https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-images.html#describe-images)). This field supports substitutions for `{{.BaseOS}}` and `{{.K8sVersion}}` with the base OS and kubernetes version, respectively.
- `.imageLookup.org` - The AWS org ID that will be used as value for the `owner-id` filter.
- `.imageLookup.baseOS` - The string to be used as a value for the `{{.BaseOS}}` substitution in the `.imageLookup.format` string.

### AMI ID

The AMI ID can be directly used in the `.amiID` parameter.

#### CAPA prebuilt AMIs

Use `clusterawsadm` to get available AMIs to create a `ClusterDeployment`:

```
clusterawsadm ami list
```

For details, see [Pre-built Kubernetes AMIs](https://cluster-api-aws.sigs.k8s.io/topics/images/built-amis.html).

## SSH access to cluster nodes

To access nodes using SSH you'll need to do two things:

- Add an SSH key added in the region where you want to deploy the cluster
- Enable Bastion host is enabled

### SSH keys

Only one SSH key is supported and it should be added in AWS prior to creating the `ClusterDeployment` object. The name of the key should then be placed under the `.spec.config.sshKeyName`.

The same SSH key will be used for all machines and a bastion host, or jump box. The bastion host is used as a single entry point that provides access to the rest of the cluster, enabling you to more tightly control access.

To enable the bastion, set the `.spec.config.bastion.enabled` option in the `ClusterDeployment` object to `true`.

You can get a full list of the bastion configuration options in the [CAPA docs](https://cluster-api-aws.sigs.k8s.io/crd/#infrastructure.cluster.x-k8s.io/v1beta2.Bastion).

The resulting `ClusterDeployment` might look something like this:

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ClusterDeployment
metadata:
  name: cluster-1
spec:
  template: aws-standalone-cp-1-0-43
  credential: aws-cred
  config:
    clusterLabels: {}
    sshKeyName: foobar
    bastion:
      enabled: true
...
```

## Configuring some of k0s, k0smotron parameters

- `k0s.arch` (string): Defines K0s Arch in its download URL. Available if [global.k0sURL](https://docs.k0rdent.io/v1.13.0/appendix/appendix-extend-mgmt/#configuring-a-global-k0s-url) is set. Possible values: `"amd64"` (default), `"arm64"`, `"arm"`.
- `k0s.cpArgs` only standalone (array of strings): A list of extra arguments to be passed to k0s controller. See: <https://docs.k0sproject.io/stable/cli/k0s_controller>.
- `k0s.workerArgs` (array of strings): A list of extra arguments for configuring the k0s worker node. See: <https://docs.k0sproject.io/stable/cli/k0s_worker>.
- `k0smotron.controllerPlaneFlags` only hosted (array of strings): The `controllerPlaneFlags` parameter enables you to configure additional flags for the k0s control plane and to override existing flags. The default flags are kept unless they are explicitly overriden. Flags with arguments must be specified as a single string, such as `--some-flag=argument`.

## Etcd encryption at rest for hosted and standalone templates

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

## EKS templates

Warning

When deploying an EKS cluster please note that [additional steps](https://docs.k0rdent.io/v1.13.0/troubleshooting/admin-troubleshooting-aws-vpcs/index.md) may be needed for proper VPC removal.

Warning

You may encounter an issue where EKS machines are not created due to the `ControlPlaneIsStable` preflight check failure during EKS cluster deployment. Please follow this [instruction](https://docs.k0rdent.io/v1.13.0/troubleshooting/known-issues-eks/#eks-machines-are-not-created-controlplaneisstable-preflight-check-failed) to apply the workaround.

EKS templates use parameters similar to AWS and the resulting EKS `ClusterDeployment` looks something like this:

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ClusterDeployment
metadata:
  name: cluster-1
spec:
  template: aws-eks-1-0-13
  credential: aws-cred
  config:
    clusterLabels: {}
    sshKeyName: foobar
    region: ${AWS_REGION}
    workersNumber: 1
...
```

## Non-root volumes

To configure options for non-root storage volumes, set the corresponding fields in the `ClusterDeployment` responsible for these settings, which depend on the template in use:

| Template                   | Section(s)                                                        |
| -------------------------- | ----------------------------------------------------------------- |
| `aws-standalone-cp-1-0-43` | `.spec.controlPlane.nonRootVolumes`,`.spec.worker.nonRootVolumes` |
| `aws-hosted-cp-1-0-46`     | `.spec.nonRootVolumes`                                            |
| `aws-eks-1-0-13`           | `.spec.worker.nonRootVolumes`                                     |

The `nonRootVolumes` field is **a list** of [Volumes](https://cluster-api-aws.sigs.k8s.io/crd/#infrastructure.cluster.x-k8s.io/v1beta2.Volume).

## Setting the `managementClusterName` parameter for Hosted Control Plane clusters

The `managementClusterName` parameter is **required** for hosted control plane clusters. It should match the `<cluster-id>` from the `kubernetes.io/cluster/<cluster-id> = owned` tag on existing AWS network resources:

### Management Cluster Deployed on EKS

- If deployed using k0rdent (`aws-eks` template), the EKS cluster name defaults to: `<namespace>_<clusterdeploymentname>-cp`, or to the value of `eksClusterName` if explicitly set.
- If deployed separately (using `eksctl` or manually via the AWS console), the `<cluster-id>` is typically the **EKS cluster name**.

### Management Cluster is EC2-Based (Self-Managed)

- If deployed using k0rdent (`aws-standalone-cp` template), use the **name of the ClusterDeployment** object.
- If created with Cluster API Provider AWS, use the value of `spec.clusterName` from the Cluster object.
