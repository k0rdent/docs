# Install k0rdent

This section assumes that you already have a kubernetes cluster installed. If you need to setup a cluster you can follow the [Create and prepare a Kubernetes cluster with k0s](https://docs.k0rdent.io/v1.13.0/admin/installation/create-mgmt-clusters/mgmt-create-k0s-single/index.md) to create a test cluster, or [Create and prepare a production grade Kubernetes cluster with EKS](https://docs.k0rdent.io/v1.13.0/admin/installation/create-mgmt-clusters/mgmt-create-eks-multi/index.md) to create something more substantial.

The actual management cluster is a Kubernetes cluster with the k0rdent application installed. The simplest way to install k0rdent is through its Helm chart. You can find the latest release [here](https://github.com/k0rdent/kcm/tags), and from there you can deploy the Helm chart, as in:

```
helm install kcm oci://ghcr.io/k0rdent/kcm/charts/kcm --version 1.13.0 -n kcm-system --create-namespace
```

```
Pulled: ghcr.io/k0rdent/kcm/charts/kcm:1.13.0
Digest: sha256:1deee5fee83c4c01547e12b77d122ae6420ad91b563556d97916d829c1b583ac
NAME: kcm
LAST DEPLOYED: Tue Jun 8 16:22:42 2026
NAMESPACE: kcm-system
STATUS: deployed
REVISION: 1
TEST SUITE: None
```

Note

Make sure to specify the correct release version number.

The helm chart deploys the KCM operator and prepares the environment, and KCM then proceeds to deploy the various subcomponents, including CAPI. The entire process takes a few minutes.

## Cleanup: Uninstall k0rdent

And of course when you need to clean up, you can use helm as well. Follow these steps:

1. Remove any `ClusterDeployment` objects in the cluster.

1. Delete the `Management` object:

   ```
   kubectl delete management.k0rdent kcm
   ```

1. Remove the kcm Helm release:

   ```
   helm uninstall kcm -n kcm-system
   ```

1. Finally, remove the kcm-system namespace:

   ```
   kubectl delete ns kcm-system
   ```
