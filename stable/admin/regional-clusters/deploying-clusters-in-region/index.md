# Deploying Clusters in Region

The process of creating a `ClusterDeployment` does not change when targeting a `Region`. If the `Credential` object defined in the `spec.credential` field of the `ClusterDeployment` specifies a region, all cluster resources will be deployed to the corresponding regional cluster.

See:

- [Creating Credential in Region](https://docs.k0rdent.io/v1.13.0/admin/regional-clusters/creating-credential-in-region/index.md) for details about regional credential setup.
- [Deploying a Cluster](https://docs.k0rdent.io/v1.13.0/admin/clusters/deploy-cluster/index.md) for cluster deployment instruction.
