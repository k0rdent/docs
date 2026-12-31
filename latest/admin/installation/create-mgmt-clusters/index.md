# Creating the management cluster

The type of cluster you create for as a k0rdent management cluster is going to depend on how you're going to use it. For example, a simple [single-node k0s install](https://docs.k0rdent.io/v1.13.0/admin/installation/create-mgmt-clusters/mgmt-create-k0s-single/index.md) is sufficient for testing and evaluation, but you will want a multi-node, etcd-backed cluster such as one created using [k0sctl](https://docs.k0sproject.io/stable/k0sctl-install/) or [EKS](https://docs.k0rdent.io/v1.13.0/admin/installation/create-mgmt-clusters/mgmt-create-eks-multi/index.md) for production.

Note

For best results use Kubernetes version 1.32. or above.

In a production environment, you will always want to ensure that your management cluster is backed up. There are a few caveats and things you need to take into account when backing up k0rdent. More info can be found in the guide at [use Velero as a backup provider](https://docs.k0rdent.io/v1.13.0/admin/backup/index.md).

- [Create a single node k0s cluster](https://docs.k0rdent.io/v1.13.0/admin/installation/create-mgmt-clusters/mgmt-create-k0s-single/index.md)
- [Create a multi-node k0s cluster](https://docs.k0rdent.io/v1.13.0/admin/installation/create-mgmt-clusters/mgmt-create-k0s-multi/index.md)
- [Create a multinode EKS cluster](https://docs.k0rdent.io/v1.13.0/admin/installation/create-mgmt-clusters/mgmt-create-eks-multi/index.md)

For information on enabling audit logging, refer to [Enable Audit Logging on a Management Cluster](https://docs.k0rdent.io/v1.13.0/admin/installation/create-mgmt-clusters/enabling-audit/index.md).
