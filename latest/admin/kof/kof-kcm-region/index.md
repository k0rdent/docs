# KCM Region With KOF

## KCM/KOF Regional Cluster

How to proceed with KOF and regions depends on whether you already have a KOF regional cluster.

### Existing KOF Regional Cluster

If you already have a [KOF regional cluster](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#regional-cluster) and you want to create a KCM Region using this cluster, apply these steps:

1. Add the `k0rdent.mirantis.com/kcm-region-cluster: "true"` label to the `.metadata.labels` field of the KOF regional `ClusterDeployment`.

   If this `ClusterDeployment` has `.spec.config.clusterLabels`, add the label there instead.

1. Apply the steps in [Regional Cluster Registration](https://docs.k0rdent.io/v1.13.0/admin/regional-clusters/regional-cluster-registration/index.md) to register the KOF regional cluster in a new KCM Region with `cert-manager` disabled to avoid conflict with KOF's `cert-manager`:

   ```
   kind: Region
   ...
   spec:
     core:
       kcm:
         config:
           cert-manager:
             enabled: false
   ```

1. Apply the steps in [Create a Credential in a Region](https://docs.k0rdent.io/v1.13.0/admin/regional-clusters/creating-credential-in-region/index.md).

1. Apply the steps in [Deploying Child Clusters in a KCM Region](#deploying-child-clusters-in-a-kcm-region).

### KCM Region Installation

To install KOF on a KCM Regional Cluster, you first need to set up all required components. Please follow this documentation to create a [KCM Region Cluster](https://docs.k0rdent.io/v1.13.0/admin/regional-clusters/creating-credential-in-region/index.md).

When setting up a KCM Regional cluster to work with KOF, make sure the correct labels are applied for resource propagation:

- `k0rdent.mirantis.com/kcm-region-cluster: "true"` - Enables propagation of templates and required resources to the regional cluster.
- `k0rdent.mirantis.com/kof-aws-dns-secrets: "true"` - Propagates AWS DNS secrets to the regional cluster.

To prevent conflicts with an existing CertManager installation, disable CertManager in the KCM Region configuration. KOF will deploy its own CertManager instance automatically. Add the following configuration to the Region spec:

```
spec:
  core:
    kcm:
      config:
        cert-manager:
          enabled: false
```

Note

When creating a ClusterDeployment for a KCM Region, use a name shorter than 15 characters. Longer names may cause deployment errors.

Note

These labels are required when using KOF. To propagate resources to KCM child clusters, all necessary resources must first exist in the KCM Regional cluster. These labels will be deprecated in the future once KCM automatically propagates all required resources, as currently handled by the MultiClusterService.

### KOF Region Installation

A KCM Regional cluster can also act as a KOF Regional cluster if it has enough capacity to deploy KOF Regional cluster workloads. To enable this, add the following label to the KCM Regional ClusterDeployment:

```
k0rdent.mirantis.com/kof-cluster-role: regional
```

Note

KCM Regional and KOF Regional should be the same cluster. Don't install KOF Regional to an isolated KCM Child not seen from the Management cluster.

Note

A KCM Regional cluster cannot be extended with a KOF child role, but you can deploy a separate KOF child cluster within the same KCM Region if needed.

Make sure to apply all the main [KOF Regional Cluster](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#regional-cluster) steps for this `ClusterDeployment`.

### Istio Installation

If you want to use Istio in the KCM Regional cluster, add the following labels to the KCM Regional ClusterDeployment:

```
k0rdent.mirantis.com/istio-mesh: <REGION_NAME>
k0rdent.mirantis.com/istio-gateway: "true"
k0rdent.mirantis.com/istio-role: member
```

Note

The `k0rdent.mirantis.com/istio-mesh` label allows propagating `remote secrets` only to clusters that have this label. This label is required.

Note

To enable connectivity between a child cluster and the regional cluster, set the `k0rdent.mirantis.com/istio-mesh` label with the same `<REGION_NAME>` value on both clusters.

Note

To use Istio in the KCM Regional cluster together with KOF, make sure your instances have sufficient RAM, CPU, and disk resources. For example, [t3.xlarge](https://aws.amazon.com/ec2/instance-types/t3/) instance on AWS are the minimal instance type that provides enough RAM and CPU for this workload.

## Deploying Child Clusters in a KCM Region

By now you have created the Region, Credential, and ClusterDeployment resources. The KCM/KOF Regional cluster is up and running.

To deploy child clusters within a KCM Region, use the standard cluster templates but reference the regional credentials in the `ClusterDeployment` specification.

Example:

```
apiVersion: k0rdent.mirantis.com/v1beta1
kind: ClusterDeployment
metadata:
  name: <CHILD_CLUSTER_NAME>
  namespace: kcm-system
  labels:
    k0rdent.mirantis.com/kof-cluster-role: child
spec:
  template: aws-standalone-cp-1-0-16
  credential: <REGION_CREDENTIALS>
...
```

Make sure to apply all the main [KOF Child Cluster](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#child-cluster) steps for this `ClusterDeployment`.

Note

Within a KCM Region, all KOF clusters (both kof-regional and kof-child) operate in isolation from any KOF clusters that are not part of the same Region.
