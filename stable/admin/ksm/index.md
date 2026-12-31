# k0rdent State Management

k0rdent State Management (KSM) provides capabilities to manage workloads for k0rdent-managed child Kubernetes clusters. It enables centralized management for applications and auxiliary resources deployed to child clusters. KSM leverage [ProjectSveltos](https://projectsveltos.github.io/sveltos/main/) as built-in CD solution. Despite of built-in provider, KSM is designed with provider-agnostic capabilities. This allows users to develop their own providers with other underlying CD solution.

- **Centralized Management**: KSM allows to define which services would be installed to which clusters using declaratively defined resources in management cluster.
- **Provider Agnostic**: KSM allows you to develop custom providers to reconcile k0rdent API resources in a user-defined manner.

## Guides

Get started with the basic documentation:

- [KSM Providers](https://docs.k0rdent.io/v1.13.0/admin/ksm/ksm-providers/index.md)
- [Built-In Provider](https://docs.k0rdent.io/v1.13.0/admin/ksm/ksm-built-in-provider/index.md)
- [Build-Your-Own CD Provider](https://docs.k0rdent.io/v1.13.0/admin/ksm/ksm-byo-provider/index.md)
- [Service State Verification](https://docs.k0rdent.io/v1.13.0/admin/ksm/ksm-service-state-verification/index.md)
- [Service Templates](https://docs.k0rdent.io/v1.13.0/admin/ksm/ksm-service-templates/index.md)
- [Deploy services to multiple clusters](https://docs.k0rdent.io/v1.13.0/admin/ksm/ksm-multiclusterservice/index.md)
- [Deploy services to management cluster](https://docs.k0rdent.io/v1.13.0/admin/ksm/ksm-self-management/index.md)
