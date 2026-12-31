# Roles summary

Note

The names of the `ClusterRole` objects may have different prefixes depending on the name of the k0rdent Helm chart. The `ClusterRole` object definitions below use the `kcm` prefix, which is the default name of the k0rdent Helm chart.

## Global Admin

The `Global Admin` role provides full administrative access across all the k0rdent system.

**Name**: `kcm-global-admin-role`

**Aggregation Rule**: Includes all `ClusterRoles` with the labels:

- `k0rdent.mirantis.com/aggregate-to-global-admin: true`
- `k0rdent.mirantis.com/aggregate-to-namespace-admin: true`
- `k0rdent.mirantis.com/aggregate-to-namespace-editor: true`

**Permissions**:

1. Full access to the k0rdent API
1. Full access to Flux Helm repositories and Helm charts
1. Full access to Cluster API identities
1. Full access to namespaces and secrets

**Use case**

A user with the `Global Admin` role is authorized to perform the following actions:

1. Manage the k0rdent configuration
1. Manage namespaces in the management cluster
1. Manage `ProviderTemplate` objects: add new templates or remove unneeded ones
1. Manage `ClusterTemplate` and `ServiceTemplate` objects in any namespace, including adding and removing templates
1. Manage Flux `HelmRepository` and `HelmChart` objects in any namespace
1. Manage access rules for `ClusterTemplate` and `ServiceTemplate` objects, including distributing templates across namespaces using `TemplateChain` objects
1. Manage upgrade sequences for `ClusterTemplate` and `ServiceTemplate` objects
1. Manage and deploy Services across multiple clusters in any namespace by modifying `MultiClusterService` resources
1. Manage `ClusterDeployment` objects in any namespace
1. Manage `Credential` and `Secret` objects in any namespace
1. Upgrade k0rdent
1. Uninstall k0rdent

## Global Viewer

The `Global Viewer` role grants read-only access across the k0rdent system. It does not permit any modifications, including the creation of clusters.

**Name**: `kcm-global-viewer-role`

**Aggregation Rule**: Includes all `ClusterRole` objects with the labels:

- `k0rdent.mirantis.com/aggregate-to-global-viewer: true`
- `k0rdent.mirantis.com/aggregate-to-namespace-viewer: true`

**Permissions**:

1. Read access to k0rdent API
1. Read access to Flux Helm repositories and Helm charts
1. Read access to Cluster API identities
1. Read access to namespaces and secrets

**Use case**

A user with the `Global Viewer` role is authorized to perform the following actions:

1. View the k0rdent configuration
1. List namespaces available in the management cluster
1. List and get the detailed information about available `ProviderTemplate` objects
1. List available `ClusterTemplate` and `ServiceTemplate` objects in any namespace
1. List and view detailed information about Flux `HelmRepository` and `HelmChart` objects in any namespace
1. View access rules for `ClusterTemplate` and `ServiceTemplate` objects, including `TemplateChain` objects in any namespace
1. View full details about the created `MultiClusterService` objects
1. List and view detailed information about `ClusterDeployment` objects in any namespace
1. List and view detailed information about created `Credential` and `Secret` objects in any namespace

## Namespace Admin

The `Namespace Admin` role provides full administrative access within a namespace.

**Name**: `kcm-namespace-admin-role`

**Aggregation Rule**: Includes all `ClusterRole` objects with the labels:

- `k0rdent.mirantis.com/aggregate-to-namespace-admin: true`
- `k0rdent.mirantis.com/aggregate-to-namespace-editor: true`

**Permissions**:

1. Full access to `ClusterDeployment`, `Credential`, `ClusterTemplate` and `ServiceTemplate` objects in the namespace
1. Full access to `TemplateChain` objects in the namespace
1. Full access to Flux `HelmRepository` and `HelmChart` objects in the namespace

**Use case**

A user with the `Namespace Admin` role is authorized to perform the following actions within the namespace:

1. Create and manage all `ClusterDeployment` objects in the namespace
1. Create and manage `ClusterTemplate` and `ServiceTemplate` objects in the namespace
1. Manage the distribution and upgrade sequences of Templates within the namespace
1. Create and manage Flux `HelmRepository` and `HelmChart` objects in the namespace
1. Manage `Credential` objects created by any user in the namespace

## Namespace Editor

The `Namespace Editor` role allows users to create and modify `ClusterDeployment` objects within namespace using predefined `Credential` and `Template` objects.

**Name**: `kcm-namespace-editor-role`

**Aggregation Rule**: Includes all `ClusterRole` objects with the labels:

- `k0rdent.mirantis.com/aggregate-to-namespace-editor: true`

**Permissions**:

1. Full access to `ClusterDeployment` objects in the allowed namespace
1. Read access to `Credential`, `ClusterTemplate` and `ServiceTemplate`, and `TemplateChain` objects in the namespace
1. Read access to Flux `HelmRepository` and `HelmChart` objects in the namespace

**Use case**

A user with the `Namespace Editor` role has the following permissions in the namespace:

1. Can create and manage `ClusterDeployment` objects in the namespace using existing `Credential` and `Template` objects
1. Can list and view detailed information about the `Credential` objects available in the namespace
1. Can list and view detailed information about the available `ClusterTemplate` and `ServiceTemplate` objects and the `Template` upgrade sequences
1. Can list and view detailed information about the Flux `HelmRepository` and `HelmChart` objects

## Namespace Viewer

The `Namespace Viewer` role grants read-only access to resources within a namespace.

**Name**: `kcm-namespace-viewer-role`

**Aggregation Rule**: Includes all `ClusterRole` objects with the labels:

- `k0rdent.mirantis.com/aggregate-to-namespace-viewer: true`

**Permissions**:

1. Read access to `ClusterDeployment` objects in the namespace
1. Read access to `Credential`, `ClusterTemplate`, `ServiceTemplate`, and `TemplateChain` objects in the namespace
1. Read access to Flux `HelmRepository` and `HelmChart` objects in the namespace

**Use case**

A user with the `Namespace Viewer` role has the following permissions in the namespace:

1. Can list and view detailed information about all the `ClusterDeployment` objects in the allowed namespace
1. Can list and view detailed information about `Credential` objects available in the specific namespace
1. Can list and view detailed information about available `ClusterTemplate` and `ServiceTemplate` objects, and `Template` upgrade sequences
1. Can list and view detailed information about Flux `HelmRepository` and `HelmChart` objects
