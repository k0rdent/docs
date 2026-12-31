# API Reference

Packages:

- [k0rdent.mirantis.com/v1beta1](#k0rdentmirantiscomv1beta1)

# k0rdent.mirantis.com/v1beta1

Resource Types:

- [AccessManagement](#accessmanagement)
- [ClusterAuditPolicy](#clusterauditpolicy)
- [ClusterAuthentication](#clusterauthentication)
- [ClusterDataSource](#clusterdatasource)
- [ClusterDeployment](#clusterdeployment)
- [ClusterIPAMClaim](#clusteripamclaim)
- [ClusterIPAM](#clusteripam)
- [ClusterTemplateChain](#clustertemplatechain)
- [ClusterTemplate](#clustertemplate)
- [Credential](#credential)
- [DataSource](#datasource)
- [ManagementBackup](#managementbackup)
- [Management](#management)
- [MultiClusterService](#multiclusterservice)
- [ProviderTemplate](#providertemplate)
- [RBACPolicy](#rbacpolicy)
- [Region](#region)
- [Release](#release)
- [ServiceSet](#serviceset)
- [ServiceTemplateChain](#servicetemplatechain)
- [ServiceTemplate](#servicetemplate)
- [StateManagementProvider](#statemanagementprovider)

## AccessManagement

[↩ Parent](#k0rdentmirantiscomv1beta1)

AccessManagement is the Schema for the AccessManagements API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | AccessManagement                                                                  | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#accessmanagementspec)**                                                                       | object | spec defines the desired state                                                    | false    |
| **[status](#accessmanagementstatus)**                                                                   | object | status describes the observed state                                               | false    |

### AccessManagement.spec

[↩ Parent](#accessmanagement)

spec defines the desired state

| Name                                                     | Type     | Description                                                                                                     | Required |
| -------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------- | -------- |
| **[accessRules](#accessmanagementspecaccessrulesindex)** | []object | accessRules is the list of access rules. Each AccessRule enforces objects distribution to the TargetNamespaces. | false    |

### AccessManagement.spec.accessRules[index]

[↩ Parent](#accessmanagementspec)

AccessRule is the definition of the AccessManagement access rule. Each AccessRule enforces Templates and Credentials distribution to the TargetNamespaces

| Name                                                                          | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| ----------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **clusterAuditPolicies**                                                      | []string | clusterAuditPolicies is the list of [ClusterAuditPolicy] names that will be distributed to all the namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: ClusterAuditPolicy instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                                              | false    |
| **clusterAuthentications**                                                    | []string | clusterAuthentications is the list of [ClusterAuthentication] names that will be distributed to all the namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: ClusterAuthentication instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                                      | false    |
| **clusterTemplateChains**                                                     | []string | clusterTemplateChains is the list of [ClusterTemplateChain] names whose ClusterTemplates will be distributed to all namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: ClusterTemplateChain instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                           | false    |
| **credentials**                                                               | []string | credentials is the list of [Credential] names that will be distributed to all the namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: Credential instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                                                                       | false    |
| **dataSources**                                                               | []string | dataSources is the list of [DataSource] names that will be distributed to all the namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: DataSource instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                                                                       | false    |
| **[resources](#accessmanagementspecaccessrulesindexresourcesindex)**          | []object | resources is the generic list of resource rules. Each entry selects a set of objects of a given Kind (built-in or a custom/third-party CRD) to distribute into the namespaces matched by TargetNamespaces. Supersedes ClusterTemplateChains, ServiceTemplateChains, Credentials, ClusterAuthentications, DataSources and ClusterAuditPolicies below: any of those still populated are automatically translated into equivalent entries here.                                      | false    |
| **serviceTemplateChains**                                                     | []string | serviceTemplateChains is the list of [ServiceTemplateChain] names whose ServiceTemplates will be distributed to all namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: ServiceTemplateChain instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                           | false    |
| **[targetNamespaces](#accessmanagementspecaccessrulesindextargetnamespaces)** | object   | targetNamespaces defines the namespaces where selected objects will be distributed. Templates and Credentials will be distributed to all namespaces if unset. The KCM system namespace is always excluded, since it is the namespace objects are read from; naming it explicitly has no effect. *Validations*:- ((has(self.stringSelector) ? 1 : 0) + (has(self.selector) ? 1 : 0) + (has(self.list) ? 1 : 0)) \<= 1: only one of list, selector, stringSelector can be specified | false    |

### AccessManagement.spec.accessRules[index].resources[index]

[↩ Parent](#accessmanagementspecaccessrulesindex)

ResourceRule selects a set of objects of a given Kind to distribute into the namespaces matched by the enclosing AccessRule's TargetNamespaces. Same convention as TargetNamespaces: when none of Names, Selector or StringSelector is set, every object of Kind in the KCM system namespace is distributed. Matching objects are always read from the KCM system namespace.

| Name                                                                        | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| --------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**                                                                    | string   | kind of the referenced objects. Not restricted to an enum: any namespaced Kind the controller has permission to read/write may be referenced, including custom CRDs. Cluster-scoped Kinds are rejected, since AccessManagement only ever distributes namespaced objects.                                                                                                                                                                                                                                                                          | true     |
| **apiGroup**                                                                | string   | apiGroup of the referenced Kind, e.g. "k0rdent.mirantis.com" or a custom CRD's API group. Defaults to "k0rdent.mirantis.com" when omitted and Kind is one of the built-in Kinds (ClusterTemplate, ClusterTemplateChain, ServiceTemplateChain, Credential, ClusterAuthentication, DataSource, ClusterAuditPolicy, RBACPolicy), covering them without requiring users to spell it out. For any other Kind, an omitted APIGroup means the core (empty) API group, the same convention used elsewhere in Kubernetes (e.g. RBAC PolicyRule.APIGroups). | false    |
| **names**                                                                   | []string | names is an explicit list of object names in the system namespace. Mutually exclusive with Selector and StringSelector.                                                                                                                                                                                                                                                                                                                                                                                                                           | false    |
| **[selector](#accessmanagementspecaccessrulesindexresourcesindexselector)** | object   | selector selects objects in the system namespace by label. Mutually exclusive with Names and StringSelector.                                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **stringSelector**                                                          | string   | stringSelector is a label query in string form. Mutually exclusive with Names and Selector.                                                                                                                                                                                                                                                                                                                                                                                                                                                       | false    |

### AccessManagement.spec.accessRules[index].resources[index].selector

[↩ Parent](#accessmanagementspecaccessrulesindexresourcesindex)

selector selects objects in the system namespace by label. Mutually exclusive with Names and StringSelector.

| Name                                                                                                     | Type              | Description                                                                                                                                                                                                                                                     | Required |
| -------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[matchExpressions](#accessmanagementspecaccessrulesindexresourcesindexselectormatchexpressionsindex)** | []object          | matchExpressions is a list of label selector requirements. The requirements are ANDed.                                                                                                                                                                          | false    |
| **matchLabels**                                                                                          | map[string]string | matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed. | false    |

### AccessManagement.spec.accessRules[index].resources[index].selector.matchExpressions[index]

[↩ Parent](#accessmanagementspecaccessrulesindexresourcesindexselector)

A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.

| Name         | Type     | Description                                                                                                                                                                                                                                | Required |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **key**      | string   | key is the label key that the selector applies to.                                                                                                                                                                                         | true     |
| **operator** | string   | operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.                                                                                                                       | true     |
| **values**   | []string | values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch. | false    |

### AccessManagement.spec.accessRules[index].targetNamespaces

[↩ Parent](#accessmanagementspecaccessrulesindex)

targetNamespaces defines the namespaces where selected objects will be distributed. Templates and Credentials will be distributed to all namespaces if unset. The KCM system namespace is always excluded, since it is the namespace objects are read from; naming it explicitly has no effect.

| Name                                                                          | Type     | Description                                                                                                             | Required |
| ----------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------- | -------- |
| **list**                                                                      | []string | list is the list of object/namespace names to select. Mutually exclusive with Selector and StringSelector.              | false    |
| **[selector](#accessmanagementspecaccessrulesindextargetnamespacesselector)** | object   | selector is a structured label query to select objects/namespaces. Mutually exclusive with List and StringSelector.     | false    |
| **stringSelector**                                                            | string   | stringSelector is a label query in string form to select objects/namespaces. Mutually exclusive with List and Selector. | false    |

### AccessManagement.spec.accessRules[index].targetNamespaces.selector

[↩ Parent](#accessmanagementspecaccessrulesindextargetnamespaces)

selector is a structured label query to select objects/namespaces. Mutually exclusive with List and StringSelector.

| Name                                                                                                       | Type              | Description                                                                                                                                                                                                                                                     | Required |
| ---------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[matchExpressions](#accessmanagementspecaccessrulesindextargetnamespacesselectormatchexpressionsindex)** | []object          | matchExpressions is a list of label selector requirements. The requirements are ANDed.                                                                                                                                                                          | false    |
| **matchLabels**                                                                                            | map[string]string | matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed. | false    |

### AccessManagement.spec.accessRules[index].targetNamespaces.selector.matchExpressions[index]

[↩ Parent](#accessmanagementspecaccessrulesindextargetnamespacesselector)

A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.

| Name         | Type     | Description                                                                                                                                                                                                                                | Required |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **key**      | string   | key is the label key that the selector applies to.                                                                                                                                                                                         | true     |
| **operator** | string   | operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.                                                                                                                       | true     |
| **values**   | []string | values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch. | false    |

### AccessManagement.status

[↩ Parent](#accessmanagement)

status describes the observed state

| Name                                                   | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                            | Required |
| ------------------------------------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[current](#accessmanagementstatuscurrentindex)**     | []object | current reflects the applied access rules configuration.                                                                                                                                                                                                                                                                                                                                                               | false    |
| **error**                                              | string   | error is the aggregate error message occurred during the reconciliation (if any). See Resources for a per-Kind breakdown.                                                                                                                                                                                                                                                                                              | false    |
| **observedGeneration**                                 | integer  | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1                                                                                                                                                                                                                                                                                                                                       | false    |
| **[resources](#accessmanagementstatusresourcesindex)** | []object | resources reports the resolution outcome for each distinct Kind referenced across all AccessRules during the last reconciliation. A generic multi-Kind mechanism can fail per-Kind (bad selector matched nothing, target Kind rejected as cluster-scoped, RBAC/discovery not ready for a Kind) independently of the others, so those failures are reported individually here in addition to the aggregate Error above. | false    |

### AccessManagement.status.current[index]

[↩ Parent](#accessmanagementstatus)

AccessRule is the definition of the AccessManagement access rule. Each AccessRule enforces Templates and Credentials distribution to the TargetNamespaces

| Name                                                                        | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| --------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **clusterAuditPolicies**                                                    | []string | clusterAuditPolicies is the list of [ClusterAuditPolicy] names that will be distributed to all the namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: ClusterAuditPolicy instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                                              | false    |
| **clusterAuthentications**                                                  | []string | clusterAuthentications is the list of [ClusterAuthentication] names that will be distributed to all the namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: ClusterAuthentication instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                                      | false    |
| **clusterTemplateChains**                                                   | []string | clusterTemplateChains is the list of [ClusterTemplateChain] names whose ClusterTemplates will be distributed to all namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: ClusterTemplateChain instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                           | false    |
| **credentials**                                                             | []string | credentials is the list of [Credential] names that will be distributed to all the namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: Credential instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                                                                       | false    |
| **dataSources**                                                             | []string | dataSources is the list of [DataSource] names that will be distributed to all the namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: DataSource instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                                                                       | false    |
| **[resources](#accessmanagementstatuscurrentindexresourcesindex)**          | []object | resources is the generic list of resource rules. Each entry selects a set of objects of a given Kind (built-in or a custom/third-party CRD) to distribute into the namespaces matched by TargetNamespaces. Supersedes ClusterTemplateChains, ServiceTemplateChains, Credentials, ClusterAuthentications, DataSources and ClusterAuditPolicies below: any of those still populated are automatically translated into equivalent entries here.                                      | false    |
| **serviceTemplateChains**                                                   | []string | serviceTemplateChains is the list of [ServiceTemplateChain] names whose ServiceTemplates will be distributed to all namespaces specified in TargetNamespaces. Deprecated: use Resources with kind: ServiceTemplateChain instead. Populating this field is still accepted; it is automatically translated into an equivalent entry in Resources by a mutating webhook on write. Will be removed in a future API version.                                                           | false    |
| **[targetNamespaces](#accessmanagementstatuscurrentindextargetnamespaces)** | object   | targetNamespaces defines the namespaces where selected objects will be distributed. Templates and Credentials will be distributed to all namespaces if unset. The KCM system namespace is always excluded, since it is the namespace objects are read from; naming it explicitly has no effect. *Validations*:- ((has(self.stringSelector) ? 1 : 0) + (has(self.selector) ? 1 : 0) + (has(self.list) ? 1 : 0)) \<= 1: only one of list, selector, stringSelector can be specified | false    |

### AccessManagement.status.current[index].resources[index]

[↩ Parent](#accessmanagementstatuscurrentindex)

ResourceRule selects a set of objects of a given Kind to distribute into the namespaces matched by the enclosing AccessRule's TargetNamespaces. Same convention as TargetNamespaces: when none of Names, Selector or StringSelector is set, every object of Kind in the KCM system namespace is distributed. Matching objects are always read from the KCM system namespace.

| Name                                                                      | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**                                                                  | string   | kind of the referenced objects. Not restricted to an enum: any namespaced Kind the controller has permission to read/write may be referenced, including custom CRDs. Cluster-scoped Kinds are rejected, since AccessManagement only ever distributes namespaced objects.                                                                                                                                                                                                                                                                          | true     |
| **apiGroup**                                                              | string   | apiGroup of the referenced Kind, e.g. "k0rdent.mirantis.com" or a custom CRD's API group. Defaults to "k0rdent.mirantis.com" when omitted and Kind is one of the built-in Kinds (ClusterTemplate, ClusterTemplateChain, ServiceTemplateChain, Credential, ClusterAuthentication, DataSource, ClusterAuditPolicy, RBACPolicy), covering them without requiring users to spell it out. For any other Kind, an omitted APIGroup means the core (empty) API group, the same convention used elsewhere in Kubernetes (e.g. RBAC PolicyRule.APIGroups). | false    |
| **names**                                                                 | []string | names is an explicit list of object names in the system namespace. Mutually exclusive with Selector and StringSelector.                                                                                                                                                                                                                                                                                                                                                                                                                           | false    |
| **[selector](#accessmanagementstatuscurrentindexresourcesindexselector)** | object   | selector selects objects in the system namespace by label. Mutually exclusive with Names and StringSelector.                                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **stringSelector**                                                        | string   | stringSelector is a label query in string form. Mutually exclusive with Names and Selector.                                                                                                                                                                                                                                                                                                                                                                                                                                                       | false    |

### AccessManagement.status.current[index].resources[index].selector

[↩ Parent](#accessmanagementstatuscurrentindexresourcesindex)

selector selects objects in the system namespace by label. Mutually exclusive with Names and StringSelector.

| Name                                                                                                   | Type              | Description                                                                                                                                                                                                                                                     | Required |
| ------------------------------------------------------------------------------------------------------ | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[matchExpressions](#accessmanagementstatuscurrentindexresourcesindexselectormatchexpressionsindex)** | []object          | matchExpressions is a list of label selector requirements. The requirements are ANDed.                                                                                                                                                                          | false    |
| **matchLabels**                                                                                        | map[string]string | matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed. | false    |

### AccessManagement.status.current[index].resources[index].selector.matchExpressions[index]

[↩ Parent](#accessmanagementstatuscurrentindexresourcesindexselector)

A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.

| Name         | Type     | Description                                                                                                                                                                                                                                | Required |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **key**      | string   | key is the label key that the selector applies to.                                                                                                                                                                                         | true     |
| **operator** | string   | operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.                                                                                                                       | true     |
| **values**   | []string | values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch. | false    |

### AccessManagement.status.current[index].targetNamespaces

[↩ Parent](#accessmanagementstatuscurrentindex)

targetNamespaces defines the namespaces where selected objects will be distributed. Templates and Credentials will be distributed to all namespaces if unset. The KCM system namespace is always excluded, since it is the namespace objects are read from; naming it explicitly has no effect.

| Name                                                                        | Type     | Description                                                                                                             | Required |
| --------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------- | -------- |
| **list**                                                                    | []string | list is the list of object/namespace names to select. Mutually exclusive with Selector and StringSelector.              | false    |
| **[selector](#accessmanagementstatuscurrentindextargetnamespacesselector)** | object   | selector is a structured label query to select objects/namespaces. Mutually exclusive with List and StringSelector.     | false    |
| **stringSelector**                                                          | string   | stringSelector is a label query in string form to select objects/namespaces. Mutually exclusive with List and Selector. | false    |

### AccessManagement.status.current[index].targetNamespaces.selector

[↩ Parent](#accessmanagementstatuscurrentindextargetnamespaces)

selector is a structured label query to select objects/namespaces. Mutually exclusive with List and StringSelector.

| Name                                                                                                     | Type              | Description                                                                                                                                                                                                                                                     | Required |
| -------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[matchExpressions](#accessmanagementstatuscurrentindextargetnamespacesselectormatchexpressionsindex)** | []object          | matchExpressions is a list of label selector requirements. The requirements are ANDed.                                                                                                                                                                          | false    |
| **matchLabels**                                                                                          | map[string]string | matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed. | false    |

### AccessManagement.status.current[index].targetNamespaces.selector.matchExpressions[index]

[↩ Parent](#accessmanagementstatuscurrentindextargetnamespacesselector)

A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.

| Name         | Type     | Description                                                                                                                                                                                                                                | Required |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **key**      | string   | key is the label key that the selector applies to.                                                                                                                                                                                         | true     |
| **operator** | string   | operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.                                                                                                                       | true     |
| **values**   | []string | values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch. | false    |

### AccessManagement.status.resources[index]

[↩ Parent](#accessmanagementstatus)

ResourceKindStatus reports the outcome of resolving/distributing objects of a single Kind referenced by one or more ResourceRules across the AccessManagement's AccessRules.

| Name         | Type   | Description                                                                                                                                                                        | Required |
| ------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**     | string | kind this status entry applies to.                                                                                                                                                 | true     |
| **apiGroup** | string | apiGroup of the Kind this status entry applies to.                                                                                                                                 | false    |
| **error**    | string | error is the error message occurred while resolving/distributing objects of this Kind, if any. An empty Error means this Kind was processed successfully as of ObservedGeneration. | false    |

## ClusterAuditPolicy

[↩ Parent](#k0rdentmirantiscomv1beta1)

ClusterAuditPolicy is the Schema for the clusterauditpolicies API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ClusterAuditPolicy                                                                | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#clusterauditpolicyspec)**                                                                     | object | spec defines the desired state *Validations*:- self == oldSelf: Spec is immutable | true     |

### ClusterAuditPolicy.spec

[↩ Parent](#clusterauditpolicy)

spec defines the desired state

| Name                                        | Type   | Description                                                                                  | Required |
| ------------------------------------------- | ------ | -------------------------------------------------------------------------------------------- | -------- |
| **[policy](#clusterauditpolicyspecpolicy)** | object | policy contains the full content of a kubernetes [Policy] object used to configure auditing. | true     |

### ClusterAuditPolicy.spec.policy

[↩ Parent](#clusterauditpolicyspec)

policy contains the full content of a kubernetes [Policy] object used to configure auditing.

| Name                                                 | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                   | Required |
| ---------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[rules](#clusterauditpolicyspecpolicyrulesindex)** | []object | rules specify the audit Level a request should be recorded at. A request may match multiple rules, in which case the FIRST matching rule is used. The default audit level is None, but can be overridden by a catch-all rule at the end of the list. PolicyRules are strictly ordered.                                                                                                                                        | true     |
| **omitManagedFields**                                | boolean  | omitManagedFields indicates whether to omit the managed fields of the request and response bodies from being written to the API audit log. This is used as a global default - a value of 'true' will omit the managed fileds, otherwise the managed fields will be included in the API audit log. Note that this can also be specified per rule in which case the value specified in a rule will override the global default. | false    |
| **omitStages**                                       | []string | omitStages is a list of stages for which no events are created. Note that this can also be specified per rule in which case the union of both are omitted.                                                                                                                                                                                                                                                                    | false    |

### ClusterAuditPolicy.spec.policy.rules[index]

[↩ Parent](#clusterauditpolicyspecpolicy)

PolicyRule maps requests based off metadata to an audit Level. Requests must match the rules of every field (an intersection of rules).

| Name                                                                   | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ---------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **level**                                                              | string   | The Level that requests matching this rule are recorded at.                                                                                                                                                                                                                                                                                                                                                                                                                                              | true     |
| **namespaces**                                                         | []string | Namespaces that this rule matches. The empty string "" matches non-namespaced resources. An empty list implies every namespace.                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **nonResourceURLs**                                                    | []string | NonResourceURLs is a set of URL paths that should be audited. `\*`s are allowed, but only as the full, final step in the path. Examples: - `/metrics` - Log requests for apiserver metrics - `/healthz\*` - Log all health checks                                                                                                                                                                                                                                                                        | false    |
| **omitManagedFields**                                                  | boolean  | OmitManagedFields indicates whether to omit the managed fields of the request and response bodies from being written to the API audit log. - a value of 'true' will drop the managed fields from the API audit log - a value of 'false' indicates that the managed fileds should be included in the API audit log Note that the value, if specified, in this rule will override the global default If a value is not specified then the global default specified in Policy.OmitManagedFields will stand. | false    |
| **omitStages**                                                         | []string | OmitStages is a list of stages for which no events are created. Note that this can also be specified policy wide in which case the union of both are omitted. An empty list means no restrictions will apply.                                                                                                                                                                                                                                                                                            | false    |
| **[resources](#clusterauditpolicyspecpolicyrulesindexresourcesindex)** | []object | Resources that this rule matches. An empty list implies all kinds in all API groups.                                                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **userGroups**                                                         | []string | The user groups this rule applies to. A user is considered matching if it is a member of any of the UserGroups. An empty list implies every user group.                                                                                                                                                                                                                                                                                                                                                  | false    |
| **users**                                                              | []string | The users (by authenticated user name) this rule applies to. An empty list implies every user.                                                                                                                                                                                                                                                                                                                                                                                                           | false    |
| **verbs**                                                              | []string | The verbs that match this rule. An empty list implies every verb.                                                                                                                                                                                                                                                                                                                                                                                                                                        | false    |

### ClusterAuditPolicy.spec.policy.rules[index].resources[index]

[↩ Parent](#clusterauditpolicyspecpolicyrulesindex)

GroupResources represents resource kinds in an API group.

| Name              | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Required |
| ----------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **group**         | string   | Group is the name of the API group that contains the resources. The empty string represents the core API group. `\*` matches all groups                                                                                                                                                                                                                                                                                                                                       | false    |
| **resourceNames** | []string | ResourceNames is a list of resource instance names that the policy matches. Using this field requires Resources to be specified. An empty list implies that every instance of the resource is matched.                                                                                                                                                                                                                                                                        | false    |
| **resources**     | []string | Resources is a list of resources this rule applies to. For example: - `pods` matches pods. - `pods/log` matches the log subresource of pods. - `\*` matches all resources and their subresources. - `pods/\*` matches all subresources of pods. - `\*/scale` matches all scale subresources. If wildcard is present, the validation rule will ensure resources do not overlap with each other. An empty list implies all resources and subresources in this API groups apply. | false    |

## ClusterAuthentication

[↩ Parent](#k0rdentmirantiscomv1beta1)

ClusterAuthentication is the Schema for the cluster authentication configuration API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ClusterAuthentication                                                             | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#clusterauthenticationspec)**                                                                  | object | spec defines the desired state                                                    | true     |

### ClusterAuthentication.spec

[↩ Parent](#clusterauthentication)

spec defines the desired state

| Name                                                                                     | Type   | Description                                                                                                                                                                                                                                                                                                 | Required |
| ---------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[authenticationConfiguration](#clusterauthenticationspecauthenticationconfiguration)** | object | authenticationConfiguration contains the full content of an [AuthenticationConfiguration] object, which defines how the API server should perform request authentication. For more details, see: https://kubernetes.io/docs/reference/access-authn-authz/authentication/#using-authentication-configuration | true     |
| **[caSecret](#clusterauthenticationspeccasecret)**                                       | object | caSecret is the reference to the secret containing the CA certificates used to validate the connection to the issuers endpoints.                                                                                                                                                                            | false    |

### ClusterAuthentication.spec.authenticationConfiguration

[↩ Parent](#clusterauthenticationspec)

authenticationConfiguration contains the full content of an [AuthenticationConfiguration] object, which defines how the API server should perform request authentication.

For more details, see: <https://kubernetes.io/docs/reference/access-authn-authz/authentication/#using-authentication-configuration>

| Name                                                                            | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Required |
| ------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[jwt](#clusterauthenticationspecauthenticationconfigurationjwtindex)**        | []object | jwt is a list of authenticator to authenticate Kubernetes users using JWT compliant tokens. The authenticator will attempt to parse a raw ID token, verify it's been signed by the configured issuer. The public key to verify the signature is discovered from the issuer's public endpoint using OIDC discovery. For an incoming token, each JWT authenticator will be attempted in the order in which it is specified in this list. Note however that other authenticators may run before or after the JWT authenticators. The specific position of JWT authenticators in relation to other authenticators is neither defined nor stable across releases. Since each JWT authenticator must have a unique issuer URL, at most one JWT authenticator will attempt to cryptographically validate the token. The minimum valid JWT payload must contain the following claims: { "iss": "https://issuer.example.com", "aud": ["audience"], "exp": 1234567890, "": "username" } | true     |
| **[anonymous](#clusterauthenticationspecauthenticationconfigurationanonymous)** | object   | anonymous configures anonymous authentication; when present, --anonymous-auth must not be set                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | false    |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index]

[↩ Parent](#clusterauthenticationspecauthenticationconfiguration)

JWTAuthenticator provides the configuration for a single JWT authenticator.

| Name                                                                                                               | Type     | Description                                                                                                                                                                                                                                                                                                                                                        | Required |
| ------------------------------------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **[claimMappings](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappings)**                    | object   | claimMappings points claims of a token to be treated as user attributes.                                                                                                                                                                                                                                                                                           | true     |
| **[issuer](#clusterauthenticationspecauthenticationconfigurationjwtindexissuer)**                                  | object   | issuer contains the basic OIDC provider connection options.                                                                                                                                                                                                                                                                                                        | true     |
| **[claimValidationRules](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimvalidationrulesindex)** | []object | claimValidationRules are rules that are applied to validate token claims to authenticate users.                                                                                                                                                                                                                                                                    | false    |
| **[userValidationRules](#clusterauthenticationspecauthenticationconfigurationjwtindexuservalidationrulesindex)**   | []object | userValidationRules are rules that are applied to final user before completing authentication. These allow invariants to be applied to incoming identities such as preventing the use of the system: prefix that is commonly used by Kubernetes components. The validation rules are logically ANDed together and must all return true for the validation to pass. | false    |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index].claimMappings

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationjwtindex)

claimMappings points claims of a token to be treated as user attributes.

| Name                                                                                               | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Required |
| -------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[username](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappingsusername)** | object   | username represents an option for the username attribute. The claim's value must be a singular string. Same as the --oidc-username-claim and --oidc-username-prefix flags. If username.expression is set, the expression must produce a string value. If username.expression uses 'claims.email', then 'claims.email_verified' must be used in username.expression or extra[\*].valueExpression or claimValidationRules[\*].expression. An example claim validation rule expression that matches the validation automatically applied when username.claim is set to 'email' is 'claims.?email_verified.orValue(true) == true'. By explicitly comparing the value to true, we let type-checking see the result will be a boolean, and to make sure a non-boolean email_verified claim will be caught at runtime. In the flag based approach, the --oidc-username-claim and --oidc-username-prefix are optional. If --oidc-username-claim is not set, the default value is "sub". For the authentication config, there is no defaulting for claim or prefix. The claim and prefix must be set explicitly. For claim, if --oidc-username-claim was not set with legacy flag approach, configure username.claim="sub" in the authentication config. For prefix: (1) --oidc-username-prefix="-", no prefix was added to the username. For the same behavior using authentication config, set username.prefix="" (2) --oidc-username-prefix="" and --oidc-username-claim != "email", prefix was "#". For the same behavior using authentication config, set username.prefix="#" (3) --oidc-username-prefix="". For the same behavior using authentication config, set username.prefix="" | true     |
| **[extra](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappingsextraindex)**  | []object | extra represents an option for the extra attribute. expression must produce a string or string array value. If the value is empty, the extra mapping will not be present. hard-coded extra key/value - key: "foo" valueExpression: "'bar'" This will result in an extra attribute - foo: ["bar"] hard-coded key, value copying claim value - key: "foo" valueExpression: "claims.some_claim" This will result in an extra attribute - foo: [value of some_claim] hard-coded key, value derived from claim value - key: "admin" valueExpression: '(has(claims.is_admin) && claims.is_admin) ? "true":""' This will result in: - if is_admin claim is present and true, extra attribute - admin: ["true"] - if is_admin claim is present and false or is_admin claim is not present, no extra attribute will be added                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **[groups](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappingsgroups)**     | object   | groups represents an option for the groups attribute. The claim's value must be a string or string array claim. If groups.claim is set, the prefix must be specified (and can be the empty string). If groups.expression is set, the expression must produce a string or string array value. "", [], and null values are treated as the group mapping not being present.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | false    |
| **[uid](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappingsuid)**           | object   | uid represents an option for the uid attribute. Claim must be a singular string claim. If uid.expression is set, the expression must produce a string value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | false    |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index].claimMappings.username

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappings)

username represents an option for the username attribute. The claim's value must be a singular string. Same as the --oidc-username-claim and --oidc-username-prefix flags. If username.expression is set, the expression must produce a string value. If username.expression uses 'claims.email', then 'claims.email_verified' must be used in username.expression or extra\[*\].valueExpression or claimValidationRules\[*\].expression. An example claim validation rule expression that matches the validation automatically applied when username.claim is set to 'email' is 'claims.?email_verified.orValue(true) == true'. By explicitly comparing the value to true, we let type-checking see the result will be a boolean, and to make sure a non-boolean email_verified claim will be caught at runtime.

In the flag based approach, the --oidc-username-claim and --oidc-username-prefix are optional. If --oidc-username-claim is not set, the default value is "sub". For the authentication config, there is no defaulting for claim or prefix. The claim and prefix must be set explicitly. For claim, if --oidc-username-claim was not set with legacy flag approach, configure username.claim="sub" in the authentication config. For prefix: (1) --oidc-username-prefix="-", no prefix was added to the username. For the same behavior using authentication config, set username.prefix="" (2) --oidc-username-prefix="" and --oidc-username-claim != "email", prefix was "#". For the same behavior using authentication config, set username.prefix="#" (3) --oidc-username-prefix="". For the same behavior using authentication config, set username.prefix=""

| Name           | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| -------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **claim**      | string | claim is the JWT claim to use. Mutually exclusive with expression.                                                                                                                                                                                                                                                                                                                                                                                                                       | false    |
| **expression** | string | expression represents the expression which will be evaluated by CEL. CEL expressions have access to the contents of the token claims, organized into CEL variable: - 'claims' is a map of claim names to claim values. For example, a variable named 'sub' can be accessed as 'claims.sub'. Nested claims can be accessed using dot notation, e.g. 'claims.foo.bar'. Documentation on CEL: https://kubernetes.io/docs/reference/using-api/cel/ Mutually exclusive with claim and prefix. | false    |
| **prefix**     | string | prefix is prepended to claim's value to prevent clashes with existing names. prefix needs to be set if claim is set and can be the empty string. Mutually exclusive with expression.                                                                                                                                                                                                                                                                                                     | false    |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index].claimMappings.extra[index]

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappings)

ExtraMapping provides the configuration for a single extra mapping.

| Name                | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required |
| ------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **key**             | string | key is a string to use as the extra attribute key. key must be a domain-prefix path (e.g. example.org/foo). All characters before the first "/" must be a valid subdomain as defined by RFC 1123. All characters trailing the first "/" must be valid HTTP Path characters as defined by RFC 3986. key must be lowercase. Required to be unique.                                                                                                                                                                                                                                                                                                               | true     |
| **valueExpression** | string | valueExpression is a CEL expression to extract extra attribute value. valueExpression must produce a string or string array value. "", [], and null values are treated as the extra mapping not being present. Empty string values contained within a string array are filtered out. CEL expressions have access to the contents of the token claims, organized into CEL variable: - 'claims' is a map of claim names to claim values. For example, a variable named 'sub' can be accessed as 'claims.sub'. Nested claims can be accessed using dot notation, e.g. 'claims.foo.bar'. Documentation on CEL: https://kubernetes.io/docs/reference/using-api/cel/ | true     |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index].claimMappings.groups

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappings)

groups represents an option for the groups attribute. The claim's value must be a string or string array claim. If groups.claim is set, the prefix must be specified (and can be the empty string). If groups.expression is set, the expression must produce a string or string array value. "", [], and null values are treated as the group mapping not being present.

| Name           | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| -------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **claim**      | string | claim is the JWT claim to use. Mutually exclusive with expression.                                                                                                                                                                                                                                                                                                                                                                                                                       | false    |
| **expression** | string | expression represents the expression which will be evaluated by CEL. CEL expressions have access to the contents of the token claims, organized into CEL variable: - 'claims' is a map of claim names to claim values. For example, a variable named 'sub' can be accessed as 'claims.sub'. Nested claims can be accessed using dot notation, e.g. 'claims.foo.bar'. Documentation on CEL: https://kubernetes.io/docs/reference/using-api/cel/ Mutually exclusive with claim and prefix. | false    |
| **prefix**     | string | prefix is prepended to claim's value to prevent clashes with existing names. prefix needs to be set if claim is set and can be the empty string. Mutually exclusive with expression.                                                                                                                                                                                                                                                                                                     | false    |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index].claimMappings.uid

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationjwtindexclaimmappings)

uid represents an option for the uid attribute. Claim must be a singular string claim. If uid.expression is set, the expression must produce a string value.

| Name           | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Required |
| -------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **claim**      | string | claim is the JWT claim to use. Either claim or expression must be set. Mutually exclusive with expression.                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **expression** | string | expression represents the expression which will be evaluated by CEL. CEL expressions have access to the contents of the token claims, organized into CEL variable: - 'claims' is a map of claim names to claim values. For example, a variable named 'sub' can be accessed as 'claims.sub'. Nested claims can be accessed using dot notation, e.g. 'claims.foo.bar'. Documentation on CEL: https://kubernetes.io/docs/reference/using-api/cel/ Mutually exclusive with claim. | false    |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index].issuer

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationjwtindex)

issuer contains the basic OIDC provider connection options.

| Name                     | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Required |
| ------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **audiences**            | []string | audiences is the set of acceptable audiences the JWT must be issued to. At least one of the entries must match the "aud" claim in presented JWTs. Same value as the --oidc-client-id flag (though this field supports an array). Required to be non-empty.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | true     |
| **url**                  | string   | url points to the issuer URL in a format https://url or https://url/path. This must match the "iss" claim in the presented JWT, and the issuer returned from discovery. Same value as the --oidc-issuer-url flag. Discovery information is fetched from "{url}/.well-known/openid-configuration" unless overridden by discoveryURL. Required to be unique across all JWT authenticators. Note that egress selection configuration is not used for this network connection.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | true     |
| **audienceMatchPolicy**  | string   | audienceMatchPolicy defines how the "audiences" field is used to match the "aud" claim in the presented JWT. Allowed values are: 1. "MatchAny" when multiple audiences are specified and 2. empty (or unset) or "MatchAny" when a single audience is specified. - MatchAny: the "aud" claim in the presented JWT must match at least one of the entries in the "audiences" field. For example, if "audiences" is ["foo", "bar"], the "aud" claim in the presented JWT must contain either "foo" or "bar" (and may contain both). - "": The match policy can be empty (or unset) when a single audience is specified in the "audiences" field. The "aud" claim in the presented JWT must contain the single audience (and may contain others). For more nuanced audience validation, use claimValidationRules. example: claimValidationRule[].expression: 'sets.equivalent(claims.aud, ["bar", "foo", "baz"])' to require an exact match.                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **certificateAuthority** | string   | certificateAuthority contains PEM-encoded certificate authority certificates used to validate the connection when fetching discovery information. If unset, the system verifier is used. Same value as the content of the file referenced by the --oidc-ca-file flag.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **discoveryURL**         | string   | discoveryURL, if specified, overrides the URL used to fetch discovery information instead of using "{url}/.well-known/openid-configuration". The exact value specified is used, so "/.well-known/openid-configuration" must be included in discoveryURL if needed. The "issuer" field in the fetched discovery information must match the "issuer.url" field in the AuthenticationConfiguration and will be used to validate the "iss" claim in the presented JWT. This is for scenarios where the well-known and jwks endpoints are hosted at a different location than the issuer (such as locally in the cluster). Example: A discovery url that is exposed using kubernetes service 'oidc' in namespace 'oidc-namespace' and discovery information is available at '/.well-known/openid-configuration'. discoveryURL: "https://oidc.oidc-namespace/.well-known/openid-configuration" certificateAuthority is used to verify the TLS connection and the hostname on the leaf certificate must be set to 'oidc.oidc-namespace'. curl https://oidc.oidc-namespace/.well-known/openid-configuration (.discoveryURL field) { issuer: "https://oidc.example.com" (.url field) } discoveryURL must be different from url. Required to be unique across all JWT authenticators. Note that egress selection configuration is not used for this network connection. | false    |
| **egressSelectorType**   | string   | egressSelectorType is an indicator of which egress selection should be used for sending all traffic related to this issuer (discovery, JWKS, distributed claims, etc). If unspecified, no custom dialer is used. When specified, the valid choices are "controlplane" and "cluster". These correspond to the associated values in the --egress-selector-config-file. - controlplane: for traffic intended to go to the control plane. - cluster: for traffic intended to go to the system being managed by Kubernetes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | false    |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index].claimValidationRules[index]

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationjwtindex)

ClaimValidationRule provides the configuration for a single claim validation rule.

| Name              | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required |
| ----------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **claim**         | string | claim is the name of a required claim. Same as --oidc-required-claim flag. Only string claim keys are supported. Mutually exclusive with expression and message.                                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **expression**    | string | expression represents the expression which will be evaluated by CEL. Must produce a boolean. CEL expressions have access to the contents of the token claims, organized into CEL variable: - 'claims' is a map of claim names to claim values. For example, a variable named 'sub' can be accessed as 'claims.sub'. Nested claims can be accessed using dot notation, e.g. 'claims.foo.bar'. Must return true for the validation to pass. Documentation on CEL: https://kubernetes.io/docs/reference/using-api/cel/ Mutually exclusive with claim and requiredValue. | false    |
| **message**       | string | message customizes the returned error message when expression returns false. message is a literal string. Mutually exclusive with claim and requiredValue.                                                                                                                                                                                                                                                                                                                                                                                                           | false    |
| **requiredValue** | string | requiredValue is the value of a required claim. Same as --oidc-required-claim flag. Only string claim values are supported. If claim is set and requiredValue is not set, the claim must be present with a value set to the empty string. Mutually exclusive with expression and message.                                                                                                                                                                                                                                                                            | false    |

### ClusterAuthentication.spec.authenticationConfiguration.jwt[index].userValidationRules[index]

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationjwtindex)

UserValidationRule provides the configuration for a single user info validation rule.

| Name           | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Required |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **expression** | string | expression represents the expression which will be evaluated by CEL. Must return true for the validation to pass. CEL expressions have access to the contents of UserInfo, organized into CEL variable: - 'user' - authentication.k8s.io/v1, Kind=UserInfo object Refer to https://github.com/kubernetes/api/blob/release-1.28/authentication/v1/types.go#L105-L122 for the definition. API documentation: https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.28/#userinfo-v1-authentication-k8s-io Documentation on CEL: https://kubernetes.io/docs/reference/using-api/cel/ | true     |
| **message**    | string | message customizes the returned error message when rule returns false. message is a literal string.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |

### ClusterAuthentication.spec.authenticationConfiguration.anonymous

[↩ Parent](#clusterauthenticationspecauthenticationconfiguration)

anonymous configures anonymous authentication; when present, --anonymous-auth must not be set

| Name                                                                                            | Type     | Description                                                                        | Required |
| ----------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- | -------- |
| **enabled**                                                                                     | boolean  |                                                                                    | true     |
| **[conditions](#clusterauthenticationspecauthenticationconfigurationanonymousconditionsindex)** | []object | If set, anonymous auth is only allowed if the request meets one of the conditions. | false    |

### ClusterAuthentication.spec.authenticationConfiguration.anonymous.conditions[index]

[↩ Parent](#clusterauthenticationspecauthenticationconfigurationanonymous)

AnonymousAuthCondition describes the condition under which anonymous auth should be enabled.

| Name     | Type   | Description                               | Required |
| -------- | ------ | ----------------------------------------- | -------- |
| **path** | string | Path for which anonymous auth is enabled. | true     |

### ClusterAuthentication.spec.caSecret

[↩ Parent](#clusterauthenticationspec)

caSecret is the reference to the secret containing the CA certificates used to validate the connection to the issuers endpoints.

| Name          | Type   | Description                                                                          | Required |
| ------------- | ------ | ------------------------------------------------------------------------------------ | -------- |
| **key**       | string | key is the name of the key for the given Secret reference where the value is stored. | true     |
| **name**      | string | name is unique within a namespace to reference a secret resource.                    | false    |
| **namespace** | string | namespace defines the space within which the secret name must be unique.             | false    |

## ClusterDataSource

[↩ Parent](#k0rdentmirantiscomv1beta1)

ClusterDataSource is the Schema for the clusterdatasources API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ClusterDataSource                                                                 | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#clusterdatasourcespec)**                                                                      | object | spec defines the desired state                                                    | true     |
| **[status](#clusterdatasourcestatus)**                                                                  | object | status describes the observed state                                               | false    |

### ClusterDataSource.spec

[↩ Parent](#clusterdatasource)

spec defines the desired state

| Name           | Type   | Description                                                                                                                                                                                                                                               | Required |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **dataSource** | string | dataSource references the [DataSource] object (in the same namespace) that provides database connection information and credentials.                                                                                                                      | true     |
| **schema**     | string | schema is the name of the database for the Cluster. This value is immutable. The value defaults to the namespace and name of the [ClusterDeployment] with some short random suffix. *Validations*:- self == oldSelf: changing the schema is not supported | true     |

### ClusterDataSource.status

[↩ Parent](#clusterdatasource)

status describes the observed state

| Name                     | Type    | Description                                                                                                                                     | Required |
| ------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **caSecret**             | string  | caSecret is the name of the Secret containing the CA certificate used to establish a TLS-secured connection to the datastore, if applicable.    | false    |
| **error**                | string  | error contains a description of any errors that occurred, if applicable. It is omitted if no errors are present.                                | false    |
| **kineDataSourceSecret** | string  | kineDataSourceSecret is the name of the Secret containing credentials for the Kine datastore connection. Created and managed by the controller. | false    |
| **observedGeneration**   | integer | observedGeneration is the latest source generation observed by the controller. *Format*: int64 *Minimum*: 1                                     | false    |
| **ready**                | boolean | ready indicates whether the object is fully initialized and operational. *Default*: false                                                       | false    |

## ClusterDeployment

[↩ Parent](#k0rdentmirantiscomv1beta1)

ClusterDeployment is the Schema for the ClusterDeployments API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ClusterDeployment                                                                 | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#clusterdeploymentspec)**                                                                      | object | spec defines the desired state                                                    | true     |
| **[status](#clusterdeploymentstatus)**                                                                  | object | status describes the observed state                                               | false    |

### ClusterDeployment.spec

[↩ Parent](#clusterdeployment)

spec defines the desired state

| Name                                                 | Type    | Description                                                                                                                                                                                                                                                | Required |
| ---------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **template**                                         | string  | template is a reference to a Template object located in the same namespace.                                                                                                                                                                                | true     |
| **auditPolicy**                                      | string  | auditPolicy is the name reference to the related [ClusterAuditPolicy] object located in the same namespace containing audit policy configuration.                                                                                                          | false    |
| **cleanupOnDeletion**                                | boolean | cleanupOnDeletion specifies whether potentially orphaned Services and PVCs should be removed during the object deletion. This is a best-effort cleanup, if there is no possibility to acquire a managed cluster's kubeconfig, the cleanup will NOT happen. | false    |
| **clusterAuth**                                      | string  | clusterAuth is the name of the related [ClusterAuthentication] object                                                                                                                                                                                      | false    |
| **config**                                           | JSON    | config allows to provide parameters for template customization. If no Config provided, the field will be populated with the default values for the template and DryRun will be enabled.                                                                    | false    |
| **credential**                                       | string  | credential is the name of the related [Credential] object in the same namespace                                                                                                                                                                            | false    |
| **dataSource**                                       | string  | dataSource is the name reference to the related [DataSource] object located in the same namespace.                                                                                                                                                         | false    |
| **dryRun**                                           | boolean | dryRun specifies whether the template should be applied after validation or only validated.                                                                                                                                                                | false    |
| **[ipamClaim](#clusterdeploymentspecipamclaim)**     | object  | ipamClaim defines IP Address Management (IPAM) requirements for the cluster. It can either reference an existing IPAM claim or specify an inline claim.                                                                                                    | false    |
| **propagateCredentials**                             | boolean | propagateCredentials indicates whether credentials should be propagated for use by CCM (Cloud Controller Manager). *Default*: true                                                                                                                         | false    |
| **rbacPolicy**                                       | string  | rbacPolicy string is the name reference to the related [RBACPolicy] object located in the same namespace containing RBAC policy configuration.                                                                                                             | false    |
| **[serviceSpec](#clusterdeploymentspecservicespec)** | object  | serviceSpec is spec related to deployment of services.                                                                                                                                                                                                     | false    |

### ClusterDeployment.spec.ipamClaim

[↩ Parent](#clusterdeploymentspec)

ipamClaim defines IP Address Management (IPAM) requirements for the cluster. It can either reference an existing IPAM claim or specify an inline claim.

| Name                                            | Type   | Description                                                                                                                                              | Required |
| ----------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **ref**                                         | string | ref is the name of an existing ClusterIPAMClaim resource to use.                                                                                         | false    |
| **[spec](#clusterdeploymentspecipamclaimspec)** | object | spec defines the inline IPAM claim specification if no reference is provided. This allows for dynamic IP address allocation during cluster provisioning. | false    |

### ClusterDeployment.spec.ipamClaim.spec

[↩ Parent](#clusterdeploymentspecipamclaim)

spec defines the inline IPAM claim specification if no reference is provided. This allows for dynamic IP address allocation during cluster provisioning.

| Name                                                                      | Type   | Description                                                                                                        | Required |
| ------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------ | -------- |
| **provider**                                                              | enum   | provider is the name of the provider that this claim will be consumed by *Enum*: in-cluster, ipam-infoblox         | true     |
| **cluster**                                                               | string | cluster is the reference to the [ClusterDeployment] that this claim is for *Validations*:- oldSelf == ''           |          |
| **clusterIPAMRef**                                                        | string | clusterIPAMRef is the reference to the [ClusterIPAM] resource that this claim is for *Validations*:- oldSelf == '' |          |
| **[clusterNetwork](#clusterdeploymentspecipamclaimspecclusternetwork)**   | object | clusterNetwork defines the allocation for requisitioning ip addresses for use by the k8s cluster itself            | false    |
| **[externalNetwork](#clusterdeploymentspecipamclaimspecexternalnetwork)** | object | externalNetwork defines the allocation for requisitioning ip addresses for use by services such as load balancers  | false    |
| **[nodeNetwork](#clusterdeploymentspecipamclaimspecnodenetwork)**         | object | nodeNetwork defines the allocation requisitioning ip addresses for cluster nodes                                   | false    |

### ClusterDeployment.spec.ipamClaim.spec.clusterNetwork

[↩ Parent](#clusterdeploymentspecipamclaimspec)

clusterNetwork defines the allocation for requisitioning ip addresses for use by the k8s cluster itself

| Name            | Type     | Description                                                      | Required |
| --------------- | -------- | ---------------------------------------------------------------- | -------- |
| **cidr**        | string   | cidr notation of the allocated address space                     | false    |
| **gateway**     | string   | gateway to be used for the address space                         | false    |
| **ipAddresses** | []string | ipAddresses to be allocated                                      | false    |
| **prefix**      | integer  | prefix is the network prefix to use. *Minimum*: 0 *Maximum*: 128 | false    |

### ClusterDeployment.spec.ipamClaim.spec.externalNetwork

[↩ Parent](#clusterdeploymentspecipamclaimspec)

externalNetwork defines the allocation for requisitioning ip addresses for use by services such as load balancers

| Name            | Type     | Description                                                      | Required |
| --------------- | -------- | ---------------------------------------------------------------- | -------- |
| **cidr**        | string   | cidr notation of the allocated address space                     | false    |
| **gateway**     | string   | gateway to be used for the address space                         | false    |
| **ipAddresses** | []string | ipAddresses to be allocated                                      | false    |
| **prefix**      | integer  | prefix is the network prefix to use. *Minimum*: 0 *Maximum*: 128 | false    |

### ClusterDeployment.spec.ipamClaim.spec.nodeNetwork

[↩ Parent](#clusterdeploymentspecipamclaimspec)

nodeNetwork defines the allocation requisitioning ip addresses for cluster nodes

| Name            | Type     | Description                                                      | Required |
| --------------- | -------- | ---------------------------------------------------------------- | -------- |
| **cidr**        | string   | cidr notation of the allocated address space                     | false    |
| **gateway**     | string   | gateway to be used for the address space                         | false    |
| **ipAddresses** | []string | ipAddresses to be allocated                                      | false    |
| **prefix**      | integer  | prefix is the network prefix to use. *Minimum*: 0 *Maximum*: 128 | false    |

### ClusterDeployment.spec.serviceSpec

[↩ Parent](#clusterdeploymentspec)

serviceSpec is spec related to deployment of services.

| Name                                                                                   | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required |
| -------------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **continueOnError**                                                                    | boolean  | continueOnError specifies if the services deployment should continue if an error occurs. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                                                           | false    |
| **[driftExclusions](#clusterdeploymentspecservicespecdriftexclusionsindex)**           | []object | driftExclusions specifies specific configurations of resources to ignore for drift detection. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                                                      | false    |
| **[driftIgnore](#clusterdeploymentspecservicespecdriftignoreindex)**                   | []object | driftIgnore specifies resources to ignore for drift detection. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **[policyRefs](#clusterdeploymentspecservicespecpolicyrefsindex)**                     | []object | policyRefs references all the ConfigMaps/Secrets/Flux Sources containing kubernetes resources that need to be deployed in the target clusters. The values contained in those resources can be static or leverage Go templates for dynamic customization. When expressed as templates, the values are filled in using information from resources within the management cluster before deployment (Cluster and TemplateResourceRefs) Deprecated: use .provider.config field to define provider-specific configuration. | false    |
| **priority**                                                                           | integer  | priority sets the priority for the services defined in this spec. Higher value means higher priority and lower means lower. In case of conflict with another object managing the service, the one with higher priority will get to deploy its services. Deprecated: use .provider.config field to define provider-specific configuration. *Format*: int32 *Default*: 100 *Minimum*: 1 *Maximum*: 2.147483646e+09                                                                                                     | false    |
| **[provider](#clusterdeploymentspecservicespecprovider)**                              | object   | provider is the definition of the provider to use to deploy services.                                                                                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **reload**                                                                             | boolean  | reload instances via rolling upgrade when a ConfigMap/Secret mounted as volume is modified. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                                                        | false    |
| **[services](#clusterdeploymentspecservicespecservicesindex)**                         | []object | services is a list of services created via ServiceTemplates that could be installed on the target cluster.                                                                                                                                                                                                                                                                                                                                                                                                           | false    |
| **stopOnConflict**                                                                     | boolean  | stopOnConflict specifies what to do in case of a conflict. E.g. If another object is already managing a service. By default the remaining services will be deployed even if conflict is detected. If set to true, the deployment will stop after encountering the first conflict. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                  | false    |
| **syncMode**                                                                           | enum     | syncMode specifies how services are synced in the target cluster. Deprecated: use .provider.config field to define provider-specific configuration. *Enum*: OneTime, Continuous, ContinuousWithDriftDetection, DryRun *Default*: Continuous                                                                                                                                                                                                                                                                          | false    |
| **[templateResourceRefs](#clusterdeploymentspecservicespectemplateresourcerefsindex)** | []object | templateResourceRefs is a list of resources to collect from the management cluster, the values from which can be used in templates. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                | false    |

### ClusterDeployment.spec.serviceSpec.driftExclusions[index]

[↩ Parent](#clusterdeploymentspecservicespec)

| Name                                                                      | Type     | Description                                                                        | Required |
| ------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- | -------- |
| **paths**                                                                 | []string | Paths is a slice of JSON6902 paths to exclude from configuration drift evaluation. | true     |
| **[target](#clusterdeploymentspecservicespecdriftexclusionsindextarget)** | object   | Target points to the resources that the paths refers to.                           | false    |

### ClusterDeployment.spec.serviceSpec.driftExclusions[index].target

[↩ Parent](#clusterdeploymentspecservicespecdriftexclusionsindex)

Target points to the resources that the paths refers to.

| Name                   | Type   | Description                                                                                                                                                                                                                                                         | Required |
| ---------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **annotationSelector** | string | AnnotationSelector is a string that follows the label selection expression https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api It matches with the resource annotations.                                                                  | false    |
| **group**              | string | Group is the API group to select resources from. Together with Version and Kind it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |
| **kind**               | string | Kind of the API Group to select resources from. Together with Group and Version it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |
| **labelSelector**      | string | LabelSelector is a string that follows the label selection expression https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api It matches with the resource labels.                                                                            | false    |
| **name**               | string | Name to match resources with.                                                                                                                                                                                                                                       | false    |
| **namespace**          | string | Namespace to select resources from.                                                                                                                                                                                                                                 | false    |
| **version**            | string | Version of the API Group to select resources from. Together with Group and Kind it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |

### ClusterDeployment.spec.serviceSpec.driftIgnore[index]

[↩ Parent](#clusterdeploymentspecservicespec)

| Name                   | Type   | Description                                                                                                                                                                                                                                                         | Required |
| ---------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **annotationSelector** | string | AnnotationSelector is a string that follows the label selection expression https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api It matches with the resource annotations.                                                                  | false    |
| **group**              | string | Group is the API group to select resources from. Together with Version and Kind it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |
| **kind**               | string | Kind of the API Group to select resources from. Together with Group and Version it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |
| **labelSelector**      | string | LabelSelector is a string that follows the label selection expression https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api It matches with the resource labels.                                                                            | false    |
| **name**               | string | Name to match resources with.                                                                                                                                                                                                                                       | false    |
| **namespace**          | string | Namespace to select resources from.                                                                                                                                                                                                                                 | false    |
| **version**            | string | Version of the API Group to select resources from. Together with Group and Kind it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |

### ClusterDeployment.spec.serviceSpec.policyRefs[index]

[↩ Parent](#clusterdeploymentspecservicespec)

| Name                                                                       | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Required |
| -------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deploymentType**                                                         | enum    | DeploymentType indicates whether resources need to be deployed into the management cluster (local) or the managed cluster (remote) *Enum*: Local, Remote *Default*: Remote                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **force**                                                                  | boolean | Force indicates whether Sveltos should delete and recreate a resource defined in this PolicyRef when an update is rejected with an error that only a delete+recreate can resolve (eg an invalid combination of fields, or a field enforced as immutable). By default, such errors are surfaced instead of recreating the resource. This applies to every resource produced by this PolicyRef. To force just one resource, regardless of this field's value, annotate that resource with projectsveltos.io/forceRecreate instead. *Default*: false         | false    |
| **kind**                                                                   | enum    | Kind of the resource. Supported kinds are: - ConfigMap/Secret - flux GitRepository;OCIRepository;Bucket Required when RemoteURL is not set. *Enum*: GitRepository, OCIRepository, Bucket, ConfigMap, Secret                                                                                                                                                                                                                                                                                                                                               | false    |
| **name**                                                                   | string  | Name of the referenced resource. Name can be expressed as a template and instantiate using any cluster field. Required when RemoteURL is not set.                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **namespace**                                                              | string  | Namespace of the referenced resource. For ClusterProfile namespace can be left empty. In such a case, namespace will be implicit set to cluster's namespace. For Profile namespace must be left empty. Profile namespace will be used. Namespace can be expressed as a template and instantiate using any cluster field. Not used when RemoteURL is set.                                                                                                                                                                                                  | false    |
| **optional**                                                               | boolean | Optional indicates that the referenced resource is not mandatory. If set to true and the resource is not found, the error will be ignored, and Sveltos will continue processing other PolicyRefs. *Default*: false                                                                                                                                                                                                                                                                                                                                        | false    |
| **path**                                                                   | string  | Path to the directory containing the YAML files. Defaults to 'None', which translates to the root path of the SourceRef. Used only for GitRepository;OCIRepository;Bucket This value can be static or leverage Go templates for dynamic customization. When expressed as a template, it is filled in using information from resources within the management cluster before deployment (Cluster and TemplateResourceRefs)                                                                                                                                  | false    |
| **[remoteURL](#clusterdeploymentspecservicespecpolicyrefsindexremoteurl)** | object  | RemoteURL configures fetching content from an HTTP/HTTPS endpoint or an OCI registry. When set, Kind/Name/Namespace must be omitted.                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **skipNamespaceCreation**                                                  | boolean | SkipNamespaceCreation indicates whether Sveltos should skip creating the namespace for namespaced resources defined in this PolicyRef. This field is ignored for cluster-scoped resources. By default, Sveltos attempts to get or create the target namespace if it does not exist. Setting this to true avoids those calls, which is necessary when Sveltos lacks permissions to manage namespaces at the cluster level. *Default*: false                                                                                                                | false    |
| **tier**                                                                   | integer | Tier controls the order of deployment for resources coming from different PolicyRefs within the same ClusterProfile or Profile. When two PolicyRefs attempt to deploy the same resource, the PolicyRef with the lowest Tier value takes priority and deploys/updates the resource. This priority mechanism is only checked after the parent ClusterProfile has won the primary conflict resolution against other ClusterProfiles. Higher Tier values represent lower priority. The default Tier value is 100. *Format*: int32 *Default*: 100 *Minimum*: 1 | false    |

### ClusterDeployment.spec.serviceSpec.policyRefs[index].remoteURL

[↩ Parent](#clusterdeploymentspecservicespecpolicyrefsindex)

RemoteURL configures fetching content from an HTTP/HTTPS endpoint or an OCI registry. When set, Kind/Name/Namespace must be omitted.

| Name                                                                                | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Required |
| ----------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **url**                                                                             | string  | URL is the remote source serving raw YAML/JSON content. Sveltos fetches the content on every reconciliation and redeploys if the content hash has changed. Supported schemes: "http://" or "https://" — HTTP/HTTPS endpoint returning a raw YAML/JSON document, a gzip-compressed document, an uncompressed tar, or a gzip-compressed tar of .yaml/.yml/.json files "oci://" — OCI registry artifact whose layers are accepted in the same shapes: raw YAML/JSON, gzip-compressed YAML/JSON, uncompressed tar, or gzip-compressed tar URL can be expressed as a template and instantiated using any cluster field, so a single profile can fetch different content for each matching cluster, e.g. "oci://registry.example/space/app-{{ .Cluster.metadata.name }}:latest". | true     |
| **insecureSkipTLSVerify**                                                           | boolean | InsecureSkipTLSVerify controls server certificate verification. Ignored if the referenced SecretRef provides a "caFile". *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | false    |
| **interval**                                                                        | string  | Interval defines how often Sveltos re-fetches the source to detect changes. Defaults to 5 minutes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **plainHTTP**                                                                       | boolean | PlainHTTP indicates to use insecure HTTP connections when URL uses the "oci://" scheme. Ignored for "http://"/"https://" URLs. *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **[secretRef](#clusterdeploymentspecservicespecpolicyrefsindexremoteurlsecretref)** | object  | SecretRef references a Secret in the management cluster containing optional credentials for fetching the source. Both Name and Namespace must be set, allowing the Secret to live in any namespace (e.g. projectsveltos) so that a single Secret can be shared across clusters without replication. Supported Secret keys: "token" — Bearer token (Authorization: Bearer ) "username"+"password" — HTTP Basic Auth or OCI registry basic auth "caFile" — PEM-encoded CA certificate for TLS verification                                                                                                                                                                                                                                                                   | false    |
| **template**                                                                        | boolean | Template indicates that the fetched content is a Go template that must be instantiated using cluster fields and templateResourceRefs values before deployment. Equivalent to the projectsveltos.io/template annotation on a ConfigMap or Secret.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | false    |

### ClusterDeployment.spec.serviceSpec.policyRefs[index].remoteURL.secretRef

[↩ Parent](#clusterdeploymentspecservicespecpolicyrefsindexremoteurl)

SecretRef references a Secret in the management cluster containing optional credentials for fetching the source. Both Name and Namespace must be set, allowing the Secret to live in any namespace (e.g. projectsveltos) so that a single Secret can be shared across clusters without replication. Supported Secret keys: "token" — Bearer token (Authorization: Bearer ) "username"+"password" — HTTP Basic Auth or OCI registry basic auth "caFile" — PEM-encoded CA certificate for TLS verification

| Name          | Type   | Description                                                              | Required |
| ------------- | ------ | ------------------------------------------------------------------------ | -------- |
| **name**      | string | name is unique within a namespace to reference a secret resource.        | false    |
| **namespace** | string | namespace defines the space within which the secret name must be unique. | false    |

### ClusterDeployment.spec.serviceSpec.provider

[↩ Parent](#clusterdeploymentspecservicespec)

provider is the definition of the provider to use to deploy services.

| Name               | Type    | Description                                                                                                                                          | Required |
| ------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **config**         | JSON    | config is the provider-specific configuration applied to the produced objects.                                                                       | false    |
| **name**           | string  | name is the name of the [StateManagementProvider] object. *Validations*:- oldSelf == ''                                                              |          |
| **selfManagement** | boolean | selfManagement flag defines whether resources must be deployed to the management cluster itself. This field is ignored if set for ClusterDeployment. | false    |

### ClusterDeployment.spec.serviceSpec.services[index]

[↩ Parent](#clusterdeploymentspecservicespec)

Service represents a Service to be deployed.

| Name                                                                            | Type     | Description                                                                                                                               | Required |
| ------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **name**                                                                        | string   | name is the chart release.                                                                                                                | true     |
| **template**                                                                    | string   | template is a reference to a Template object located in the same namespace.                                                               | true     |
| **[dependsOn](#clusterdeploymentspecservicespecservicesindexdependsonindex)**   | []object | dependsOn specifies a list of other services that this service depends on.                                                                | false    |
| **disable**                                                                     | boolean  | disable can be set to disable handling of this service.                                                                                   | false    |
| **helmAction**                                                                  | enum     | helmAction specifies the action to take on a Helm chart *Enum*: Install, Uninstall                                                        | false    |
| **[helmOptions](#clusterdeploymentspecservicespecservicesindexhelmoptions)**    | object   | helmOptions are the options to be passed to the provider for helm installation or updates                                                 | false    |
| **namespace**                                                                   | string   | namespace is the namespace the release will be installed in. It will default to "default" if not provided. *Default*: default             | false    |
| **templateChain**                                                               | string   | templateChain defines the ServiceTemplateChain object that will be used to deploy the service along with desired ServiceTemplate version. | false    |
| **values**                                                                      | string   | values is the helm values to be passed to the chart used by the template. The string type is used in order to allow for templating.       | false    |
| **[valuesFrom](#clusterdeploymentspecservicespecservicesindexvaluesfromindex)** | []object | valuesFrom can reference a ConfigMap or Secret containing helm values.                                                                    | false    |
| **version**                                                                     | string   | version is the version of the service template.                                                                                           | false    |

### ClusterDeployment.spec.serviceSpec.services[index].dependsOn[index]

[↩ Parent](#clusterdeploymentspecservicespecservicesindex)

ServiceDependsOn identifies a service by its release name and namespace.

| Name          | Type   | Description                                           | Required |
| ------------- | ------ | ----------------------------------------------------- | -------- |
| **name**      | string | name is the release name on target cluster.           | true     |
| **namespace** | string | namespace is the release namespace on target cluster. | false    |

### ClusterDeployment.spec.serviceSpec.services[index].helmOptions

[↩ Parent](#clusterdeploymentspecservicespecservicesindex)

helmOptions are the options to be passed to the provider for helm installation or updates

| Name                                                                                              | Type              | Description                                                                                                                                                                                                                 | Required |
| ------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **atomic**                                                                                        | boolean           | atomic deletes the installation or upgrade on failure when set. The --wait flag will be set automatically if --atomic is used                                                                                               | false    |
| **createNamespace**                                                                               | boolean           | createNamespace controls whether to create the release namespace Deprecated: use .installOptions.createNamespace instead.                                                                                                   | false    |
| **dependencyUpdate**                                                                              | boolean           | dependencyUpdate updates dependencies if they are missing before installing the chart                                                                                                                                       | false    |
| **description**                                                                                   | string            | description is the description of a Helm operation                                                                                                                                                                          | false    |
| **disableHooks**                                                                                  | boolean           | disableHooks prevents hooks from running during install, upgrade, or uninstall                                                                                                                                              | false    |
| **disableOpenAPIValidation**                                                                      | boolean           | disableOpenAPIValidation skips validation of rendered templates against the Kubernetes OpenAPI schema                                                                                                                       | false    |
| **enableClientCache**                                                                             | boolean           | enableClientCache is a flag to enable Helm client cache. If it is not specified, it will be set to false.                                                                                                                   | false    |
| **[installOptions](#clusterdeploymentspecservicespecservicesindexhelmoptionsinstalloptions)**     | object            | installOptions are options specific to helm install                                                                                                                                                                         | false    |
| **labels**                                                                                        | map[string]string | labels that would be added to release metadata.                                                                                                                                                                             | false    |
| **replace**                                                                                       | boolean           | replace controls whether an existing release name can be reused Deprecated: use .installOptions.replace instead.                                                                                                            | false    |
| **skipCRDs**                                                                                      | boolean           | skipCRDs controls whether CRDs should be installed during install/upgrade operation. By default, CRDs are installed if not already present.                                                                                 | false    |
| **skipSchemaValidation**                                                                          | boolean           | skipSchemaValidation determines if JSON schema validation is disabled.                                                                                                                                                      | false    |
| **timeout**                                                                                       | string            | timeout is the time to wait for an individual Kubernetes operation such as a hook Job                                                                                                                                       | false    |
| **[uninstallOptions](#clusterdeploymentspecservicespecservicesindexhelmoptionsuninstalloptions)** | object            | uninstallOptions are options specific to helm uninstall                                                                                                                                                                     | false    |
| **[upgradeOptions](#clusterdeploymentspecservicespecservicesindexhelmoptionsupgradeoptions)**     | object            | upgradeOptions are options specific to helm upgrade                                                                                                                                                                         | false    |
| **wait**                                                                                          | boolean           | wait blocks until all Pods, PVCs, Services, and the minimum number of Pods of a Deployment, StatefulSet, or ReplicaSet are in a ready state before marking the release as successful. It will wait for as long as --timeout | false    |
| **waitForJobs**                                                                                   | boolean           | waitForJobs blocks until all Jobs complete before marking the release as successful when --wait is enabled. It will wait for as long as --timeout                                                                           | false    |

### ClusterDeployment.spec.serviceSpec.services[index].helmOptions.installOptions

[↩ Parent](#clusterdeploymentspecservicespecservicesindexhelmoptions)

installOptions are options specific to helm install

| Name                                | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Required |
| ----------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **createNamespace**                 | boolean | Create the release namespace if not present. Defaults to true *Default*: true                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **disableHooks**                    | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on install Default to false *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **recoverAfterConsecutiveFailures** | integer | RecoverAfterConsecutiveFailures is the number of consecutive install failures for this chart after which Sveltos uninstalls any existing release under this name before retrying, to clear potentially stale Helm release history that would otherwise keep blocking every subsequent install attempt. This only ever runs when there is no currently deployed release to protect: a release that is deployed, or mid-upgrade, or failed while already existing, is always retried through helm upgrade instead, never through this. It only applies to a release that was never successfully installed, or was already cleanly uninstalled. Default to 5 *Default*: 5 | false    |
| **replace**                         | boolean | Replaces if set indicates to replace an older release with this one *Default*: true                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **takeOwnership**                   | boolean | if set, install will ignore the check for helm annotations and take ownership of the existing resources *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |

### ClusterDeployment.spec.serviceSpec.services[index].helmOptions.uninstallOptions

[↩ Parent](#clusterdeploymentspecservicespecservicesindexhelmoptions)

uninstallOptions are options specific to helm uninstall

| Name                    | Type    | Description                                                                                                                                                                                                                 | Required |
| ----------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deletionPropagation** | enum    | DeletionPropagation *Enum*: orphan, foreground, background                                                                                                                                                                  | false    |
| **disableHooks**        | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on uninstall Default to false *Default*: false                      | false    |
| **keepHistory**         | boolean | When uninstall a chart with this flag, Helm removes the resources associated with the chart, but it keeps the release information. This allows to see details about the uninstalled release using the helm history command. | false    |

### ClusterDeployment.spec.serviceSpec.services[index].helmOptions.upgradeOptions

[↩ Parent](#clusterdeploymentspecservicespecservicesindexhelmoptions)

upgradeOptions are options specific to helm upgrade

| Name                     | Type    | Description                                                                                                                                                                                                                                                                                                                                 | Required |
| ------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **cleanupOnFail**        | boolean | CleanupOnFail will, if true, cause the upgrade to delete newly-created resources on a failed update. *Default*: false                                                                                                                                                                                                                       | false    |
| **disableHooks**         | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on upgrade Default to false *Default*: false                                                                                                                                        | false    |
| **force**                | boolean | Force will, if set to `true`, ignore certain warnings and perform the upgrade anyway. This should be used with caution. *Default*: false                                                                                                                                                                                                    | false    |
| **maxHistory**           | integer | MaxHistory limits the maximum number of revisions saved per release Default to 2 *Default*: 2                                                                                                                                                                                                                                               | false    |
| **recreate**             | boolean | Recreate will (if true) recreate pods after a rollback. Deprecated: This field is no longer supported *Default*: false                                                                                                                                                                                                                      | false    |
| **resetThenReuseValues** | boolean | ResetThenReuseValues will reset the values to the chart's built-ins then merge with user's last supplied values. *Default*: false                                                                                                                                                                                                           | false    |
| **resetValues**          | boolean | ResetValues will reset the values to the chart's built-ins rather than merging with existing. *Default*: false                                                                                                                                                                                                                              | false    |
| **reuseValues**          | boolean | ReuseValues copies values from the current release to a new release if the new release does not have any values. If the request already has values, or if there are no values in the current release, this does nothing. This is skipped if the ResetValues flag is set, in which case the request values are not altered. *Default*: false | false    |
| **subNotes**             | boolean | SubNotes determines whether sub-notes are rendered in the chart. *Default*: false                                                                                                                                                                                                                                                           | false    |
| **takeOwnership**        | boolean | if set, upgrade will ignore the check for helm annotations and take ownership of the existing resources *Default*: false                                                                                                                                                                                                                    | false    |
| **upgradeCRDs**          | boolean | UpgradeCRDs upgrade CRDs from the Helm Chart's crds directory By default, CRDs are not applied during Helm upgrade action by Helm https://helm.sh/docs/chart_best_practices/custom_resource_definitions/ *Default*: false                                                                                                                   | false    |

### ClusterDeployment.spec.serviceSpec.services[index].valuesFrom[index]

[↩ Parent](#clusterdeploymentspecservicespecservicesindex)

ValuesFrom is the source of the values to pass to the ServiceTemplate. The source can be a ConfigMap or a Secret located in the same namespace as the ServiceSet.

| Name     | Type   | Description                                               | Required |
| -------- | ------ | --------------------------------------------------------- | -------- |
| **kind** | enum   | kind is the kind of the source. *Enum*: ConfigMap, Secret | true     |
| **name** | string | name is the name of the source.                           | true     |

### ClusterDeployment.spec.serviceSpec.templateResourceRefs[index]

[↩ Parent](#clusterdeploymentspecservicespec)

| Name                                                                               | Type     | Description                                                                                                                                                                                                                                                                                                                                                                | Required |
| ---------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **identifier**                                                                     | string   | Identifier is how the resource will be referred to in the template                                                                                                                                                                                                                                                                                                         | true     |
| **[resource](#clusterdeploymentspecservicespectemplateresourcerefsindexresource)** | object   | Resource references a Kubernetes instance in the management cluster to fetch and use during template instantiation. For ClusterProfile namespace can be left empty. In such a case, namespace will be implicit set to cluster's namespace. Name and namespace can be expressed as a template and instantiate using any cluster field.                                      | true     |
| **ignoreStatusChanges**                                                            | boolean  | IgnoreStatusChanges indicates whether changes to the status of the referenced resource should be ignored. If set to true, only changes to the spec or metadata (generation change) will trigger a reconciliation. *Default*: false                                                                                                                                         | false    |
| **optional**                                                                       | boolean  | Optional indicates that the referenced resource is not mandatory. If set to true and the resource is not found, the error will be ignored, and Sveltos will continue processing other TemplateResourceRefs. *Default*: false                                                                                                                                               | false    |
| **watchFields**                                                                    | []string | WatchFields is an optional list of dot-separated field paths to include when computing the hash for this resource (e.g. "status.readyReplicas", "metadata.labels"). When non-empty, only the listed fields are hashed and IgnoreStatusChanges is ignored. Use this when you need to react to a specific field without being sensitive to every other change on the object. | false    |

### ClusterDeployment.spec.serviceSpec.templateResourceRefs[index].resource

[↩ Parent](#clusterdeploymentspecservicespectemplateresourcerefsindex)

Resource references a Kubernetes instance in the management cluster to fetch and use during template instantiation. For ClusterProfile namespace can be left empty. In such a case, namespace will be implicit set to cluster's namespace. Name and namespace can be expressed as a template and instantiate using any cluster field.

| Name                | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**      | string | API version of the referent.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |
| **fieldPath**       | string | If referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object. | false    |
| **kind**            | string | Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **name**            | string | Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **namespace**       | string | Namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **resourceVersion** | string | Specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **uid**             | string | UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### ClusterDeployment.status

[↩ Parent](#clusterdeployment)

status describes the observed state

| Name                                                                          | Type     | Description                                                                                                                                                                                                                                                                                                                                | Required |
| ----------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **availableUpgrades**                                                         | []string | availableUpgrades is the list of ClusterTemplate names to which this cluster can be upgraded. It can be an empty array, which means no upgrades are available.                                                                                                                                                                             | false    |
| **[conditions](#clusterdeploymentstatusconditionsindex)**                     | []object | conditions contains details for the current state of the ClusterDeployment.                                                                                                                                                                                                                                                                | false    |
| **k8sVersion**                                                                | string   | k8sVersion is the currently compatible exact Kubernetes version of the cluster. Being set only if provided by the corresponding ClusterTemplate.                                                                                                                                                                                           | false    |
| **observedGeneration**                                                        | integer  | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1                                                                                                                                                                                                                                                           | false    |
| **rbacPolicyGrant**                                                           | enum     | rbacPolicyGrant reports whether ClusterRoles and ClusterRoleBindings derived from the [RBACPolicy] named by spec.rbacPolicy may be live in this ClusterDeployment's child cluster. Empty means none are: either nothing was ever applied there, or everything that was has since been revoked. See [RBACPolicyGrantState]. *Enum*: Granted | false    |
| **region**                                                                    | string   | region shows the region the [ClusterDeployment] targets.                                                                                                                                                                                                                                                                                   | false    |
| **[services](#clusterdeploymentstatusservicesindex)**                         | []object | services contains details for the state of services.                                                                                                                                                                                                                                                                                       | false    |
| **[servicesUpgradePaths](#clusterdeploymentstatusservicesupgradepathsindex)** | []object | servicesUpgradePaths contains details for the state of services upgrade paths.                                                                                                                                                                                                                                                             | false    |

### ClusterDeployment.status.conditions[index]

[↩ Parent](#clusterdeploymentstatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

### ClusterDeployment.status.services[index]

[↩ Parent](#clusterdeploymentstatus)

ServiceState is the state of a Service

| Name                                                                   | Type     | Description                                                                                                                                                                                                                                                                                                                                | Required |
| ---------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **lastStateTransitionTime**                                            | string   | lastStateTransitionTime is the time the State was last transitioned *Format*: date-time                                                                                                                                                                                                                                                    | true     |
| **name**                                                               | string   | name is the name of the Service                                                                                                                                                                                                                                                                                                            | true     |
| **namespace**                                                          | string   | namespace is the namespace of the Service. Empty value means default namespace.                                                                                                                                                                                                                                                            | true     |
| **state**                                                              | enum     | state is the state of the Service *Enum*: Deployed, Provisioning, Failed, Pending, Deleting, Deleted                                                                                                                                                                                                                                       | true     |
| **template**                                                           | string   | template is the name of the ServiceTemplate used to deploy the Service                                                                                                                                                                                                                                                                     | true     |
| **type**                                                               | enum     | type is the type of the deployment method for the Service *Enum*: Helm, Kustomize, Resource                                                                                                                                                                                                                                                | true     |
| **[conditions](#clusterdeploymentstatusservicesindexconditionsindex)** | []object | conditions is a list of conditions for the Service                                                                                                                                                                                                                                                                                         | false    |
| **failureMessage**                                                     | string   | failureMessage is the reason why the Service failed to deploy                                                                                                                                                                                                                                                                              | false    |
| **lastDeployedHash**                                                   | string   | lastDeployedHash is the verifier's fingerprint of the provider-side configuration this service was most recently confirmed Deployed at. Used to recognise that a progressing state reported by the provider is transient noise from an unrelated apply (rather than a real change to this service) and to promote back to Deployed safely. | false    |
| **version**                                                            | string   | version is the version of the Service                                                                                                                                                                                                                                                                                                      | false    |

### ClusterDeployment.status.services[index].conditions[index]

[↩ Parent](#clusterdeploymentstatusservicesindex)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

### ClusterDeployment.status.servicesUpgradePaths[index]

[↩ Parent](#clusterdeploymentstatus)

ServiceUpgradePaths contains details for the state of service upgrade paths.

| Name                                                                                             | Type     | Description                                                             | Required |
| ------------------------------------------------------------------------------------------------ | -------- | ----------------------------------------------------------------------- | -------- |
| **name**                                                                                         | string   | name is the name of the service.                                        | true     |
| **namespace**                                                                                    | string   | namespace is the namespace of the service.                              | true     |
| **template**                                                                                     | string   | template is the name of the current service template.                   | true     |
| **[availableUpgrades](#clusterdeploymentstatusservicesupgradepathsindexavailableupgradesindex)** | []object | availableUpgrades contains details for the state of available upgrades. | false    |

### ClusterDeployment.status.servicesUpgradePaths[index].availableUpgrades[index]

[↩ Parent](#clusterdeploymentstatusservicesupgradepathsindex)

UpgradePath contains details for the state of service upgrade paths.

| Name                                                                                                 | Type     | Description                                                                                                                                     | Required |
| ---------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **upgradePaths**                                                                                     | []string | upgradePaths contains versions that the service can be upgraded to Deprecated: use Versions to define versions that service can be upgraded to. | false    |
| **[versions](#clusterdeploymentstatusservicesupgradepathsindexavailableupgradesindexversionsindex)** | []object | versions contains the list of versions that service can be upgraded to.                                                                         | false    |

### ClusterDeployment.status.servicesUpgradePaths[index].availableUpgrades[index].versions[index]

[↩ Parent](#clusterdeploymentstatusservicesupgradepathsindexavailableupgradesindex)

AvailableUpgrade is the definition of the available upgrade for the Template

| Name        | Type   | Description                                                               | Required |
| ----------- | ------ | ------------------------------------------------------------------------- | -------- |
| **name**    | string | name is the name of the Template to which the upgrade is available.       | true     |
| **version** | string | version is the version of the Template to which the upgrade is available. | false    |

## ClusterIPAMClaim

[↩ Parent](#k0rdentmirantiscomv1beta1)

ClusterIPAMClaim is the Schema for the clusteripamclaims API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ClusterIPAMClaim                                                                  | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#clusteripamclaimspec)**                                                                       | object | spec defines the desired state                                                    | true     |
| **[status](#clusteripamclaimstatus)**                                                                   | object | status describes the observed state                                               | false    |

### ClusterIPAMClaim.spec

[↩ Parent](#clusteripamclaim)

spec defines the desired state

| Name                                                        | Type   | Description                                                                                                        | Required |
| ----------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------ | -------- |
| **provider**                                                | enum   | provider is the name of the provider that this claim will be consumed by *Enum*: in-cluster, ipam-infoblox         | true     |
| **cluster**                                                 | string | cluster is the reference to the [ClusterDeployment] that this claim is for *Validations*:- oldSelf == ''           |          |
| **clusterIPAMRef**                                          | string | clusterIPAMRef is the reference to the [ClusterIPAM] resource that this claim is for *Validations*:- oldSelf == '' |          |
| **[clusterNetwork](#clusteripamclaimspecclusternetwork)**   | object | clusterNetwork defines the allocation for requisitioning ip addresses for use by the k8s cluster itself            | false    |
| **[externalNetwork](#clusteripamclaimspecexternalnetwork)** | object | externalNetwork defines the allocation for requisitioning ip addresses for use by services such as load balancers  | false    |
| **[nodeNetwork](#clusteripamclaimspecnodenetwork)**         | object | nodeNetwork defines the allocation requisitioning ip addresses for cluster nodes                                   | false    |

### ClusterIPAMClaim.spec.clusterNetwork

[↩ Parent](#clusteripamclaimspec)

clusterNetwork defines the allocation for requisitioning ip addresses for use by the k8s cluster itself

| Name            | Type     | Description                                                      | Required |
| --------------- | -------- | ---------------------------------------------------------------- | -------- |
| **cidr**        | string   | cidr notation of the allocated address space                     | false    |
| **gateway**     | string   | gateway to be used for the address space                         | false    |
| **ipAddresses** | []string | ipAddresses to be allocated                                      | false    |
| **prefix**      | integer  | prefix is the network prefix to use. *Minimum*: 0 *Maximum*: 128 | false    |

### ClusterIPAMClaim.spec.externalNetwork

[↩ Parent](#clusteripamclaimspec)

externalNetwork defines the allocation for requisitioning ip addresses for use by services such as load balancers

| Name            | Type     | Description                                                      | Required |
| --------------- | -------- | ---------------------------------------------------------------- | -------- |
| **cidr**        | string   | cidr notation of the allocated address space                     | false    |
| **gateway**     | string   | gateway to be used for the address space                         | false    |
| **ipAddresses** | []string | ipAddresses to be allocated                                      | false    |
| **prefix**      | integer  | prefix is the network prefix to use. *Minimum*: 0 *Maximum*: 128 | false    |

### ClusterIPAMClaim.spec.nodeNetwork

[↩ Parent](#clusteripamclaimspec)

nodeNetwork defines the allocation requisitioning ip addresses for cluster nodes

| Name            | Type     | Description                                                      | Required |
| --------------- | -------- | ---------------------------------------------------------------- | -------- |
| **cidr**        | string   | cidr notation of the allocated address space                     | false    |
| **gateway**     | string   | gateway to be used for the address space                         | false    |
| **ipAddresses** | []string | ipAddresses to be allocated                                      | false    |
| **prefix**      | integer  | prefix is the network prefix to use. *Minimum*: 0 *Maximum*: 128 | false    |

### ClusterIPAMClaim.status

[↩ Parent](#clusteripamclaim)

status describes the observed state

| Name                                                     | Type     | Description                                                                                                 | Required |
| -------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------- | -------- |
| **bound**                                                | boolean  | bound is a flag to indicate that the claim is bound because all ip addresses are allocated *Default*: false | false    |
| **[conditions](#clusteripamclaimstatusconditionsindex)** | []object | conditions contains details for the current state of the [ClusterIPAMClaim]                                 | false    |

### ClusterIPAMClaim.status.conditions[index]

[↩ Parent](#clusteripamclaimstatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

## ClusterIPAM

[↩ Parent](#k0rdentmirantiscomv1beta1)

ClusterIPAM is the Schema for the clusteripams API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ClusterIPAM                                                                       | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#clusteripamspec)**                                                                            | object | spec defines the desired state                                                    | true     |
| **[status](#clusteripamstatus)**                                                                        | object | status describes the observed state                                               | false    |

### ClusterIPAM.spec

[↩ Parent](#clusteripam)

spec defines the desired state

| Name                    | Type   | Description                                                                                                                     | Required |
| ----------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**            | enum   | provider identifies the provider that will consume this claim *Enum*: in-cluster, ipam-infoblox                                 | true     |
| **clusterIPAMClaimRef** | string | clusterIPAMClaimRef is a reference to the [ClusterIPAMClaim] that this [ClusterIPAM] is bound to. *Validations*:- oldSelf == '' |          |

### ClusterIPAM.status

[↩ Parent](#clusteripam)

status describes the observed state

| Name                                                    | Type     | Description                                                                                                                                                                                                                                      | Required |
| ------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **phase**                                               | enum     | phase is the current phase of the ClusterIPAM. *Enum*: Pending, Bound                                                                                                                                                                            | false    |
| **[providerData](#clusteripamstatusproviderdataindex)** | []object | providerData is the provider specific data produced for the ClusterIPAM. This field is represented as a list, because it will store multiple entries for different networks - nodes, cluster (pods, services), external - for the same provider. | false    |

### ClusterIPAM.status.providerData[index]

[↩ Parent](#clusteripamstatus)

ClusterIPAMProviderData is the data of IPAM Provider.

| Name       | Type    | Description                                          | Required |
| ---------- | ------- | ---------------------------------------------------- | -------- |
| **config** | JSON    | config contains the IPAM provider-specific data      | false    |
| **name**   | string  | name of the IPAM provider data                       | false    |
| **ready**  | boolean | ready indicates that the IPAM provider data is ready | false    |

## ClusterTemplateChain

[↩ Parent](#k0rdentmirantiscomv1beta1)

ClusterTemplateChain is the Schema for the clustertemplatechains API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ClusterTemplateChain                                                              | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#clustertemplatechainspec)**                                                                   | object | spec defines the desired state *Validations*:- self == oldSelf: Spec is immutable | false    |
| **[status](#clustertemplatechainstatus)**                                                               | object | status describes the observed state                                               | false    |

### ClusterTemplateChain.spec

[↩ Parent](#clustertemplatechain)

spec defines the desired state

| Name                                                                       | Type     | Description                                                                                                   | Required |
| -------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------- | -------- |
| **[supportedTemplates](#clustertemplatechainspecsupportedtemplatesindex)** | []object | supportedTemplates is the list of supported Templates definitions and all available upgrade sequences for it. | false    |

### ClusterTemplateChain.spec.supportedTemplates[index]

[↩ Parent](#clustertemplatechainspec)

SupportedTemplate is the supported Template definition and all available upgrade sequences for it

| Name                                                                                            | Type     | Description                                                                     | Required |
| ----------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------- | -------- |
| **name**                                                                                        | string   | name is the name of the Template.                                               | true     |
| **[availableUpgrades](#clustertemplatechainspecsupportedtemplatesindexavailableupgradesindex)** | []object | availableUpgrades is the list of available upgrades for the specified Template. | false    |

### ClusterTemplateChain.spec.supportedTemplates[index].availableUpgrades[index]

[↩ Parent](#clustertemplatechainspecsupportedtemplatesindex)

AvailableUpgrade is the definition of the available upgrade for the Template

| Name        | Type   | Description                                                               | Required |
| ----------- | ------ | ------------------------------------------------------------------------- | -------- |
| **name**    | string | name is the name of the Template to which the upgrade is available.       | true     |
| **version** | string | version is the version of the Template to which the upgrade is available. | false    |

### ClusterTemplateChain.status

[↩ Parent](#clustertemplatechain)

status describes the observed state

| Name                | Type    | Description                                                                                                                 | Required |
| ------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------- | -------- |
| **valid**           | boolean | valid indicates whether the chain is valid and can be considered when calculating available upgrade paths. *Default*: false | false    |
| **validationError** | string  | validationError provides information regarding issues encountered during templatechain validation.                          | false    |

## ClusterTemplate

[↩ Parent](#k0rdentmirantiscomv1beta1)

ClusterTemplate is the Schema for the clustertemplates API

| Name                                                                                                    | Type   | Description                                                                                                                                                                   | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                                                                                                                  | true     |
| **kind**                                                                                                | string | ClusterTemplate                                                                                                                                                               | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field.                                                                                             | true     |
| **[spec](#clustertemplatespec)**                                                                        | object | spec defines the desired state *Validations*:- self == oldSelf: Spec is immutable - !has(self.helm.chartSource): .spec.helm.chartSource is not supported for ClusterTemplates | true     |
| **[status](#clustertemplatestatus)**                                                                    | object | status describes the observed state                                                                                                                                           | false    |

### ClusterTemplate.spec

[↩ Parent](#clustertemplate)

spec defines the desired state

| Name                                 | Type              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **[helm](#clustertemplatespechelm)** | object            | helm defines the Helm chart backing the template *Validations*:- (has(self.chartSpec) ? (!has(self.chartSource) && !has(self.chartRef)): true): chartSpec, chartSource and chartRef are mutually exclusive - (has(self.chartSource) ? (!has(self.chartSpec) && !has(self.chartRef)): true): chartSpec, chartSource and chartRef are mutually exclusive - (has(self.chartRef) ? (!has(self.chartSpec) && !has(self.chartSource)): true): chartSpec, chartSource and chartRef are mutually exclusive - has(self.chartSpec) |          |
| **k8sVersion**                       | string            | k8sVersion is the exact Kubernetes version in SemVer format provided by this ClusterTemplate.                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **providerContracts**                | map[string]string | providerContracts holds key-value pairs with compatibility [contract versions], where the key is the name of the provider, and the value is the provider contract version required to be supported by the provider. \[contract versions\]: https://cluster-api.sigs.k8s.io/developer/providers/contracts                                                                                                                                                                                                                 | false    |
| **providers**                        | []string          | providers represent required CAPI providers. Should be set if not present in the Helm chart metadata.                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |

### ClusterTemplate.spec.helm

[↩ Parent](#clustertemplatespec)

helm defines the Helm chart backing the template

| Name                                                   | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------------------------------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[chartRef](#clustertemplatespechelmchartref)**       | object | chartRef is a reference to a source controller resource containing the Helm chart representing the template.                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |
| **[chartSource](#clustertemplatespechelmchartsource)** | object | chartSource is a source of a Helm chart representing the template. *Validations*:- has(self.localSourceRef) ? (self.localSourceRef.kind != 'Secret' && self.localSourceRef.kind != 'ConfigMap'): true: Secret and ConfigMap are not supported as Helm chart sources - has(self.localSourceRef) ? !has(self.remoteSourceSpec): true: LocalSource and RemoteSource are mutually exclusive. - has(self.remoteSourceSpec) ? !has(self.localSourceRef): true: LocalSource and RemoteSource are mutually exclusive. - has(self.localSourceRef) |          |
| **[chartSpec](#clustertemplatespechelmchartspec)**     | object | chartSpec defines the desired state of the HelmChart to be created by the controller *Validations*:- !has(self.verify)                                                                                                                                                                                                                                                                                                                                                                                                                   |          |

### ClusterTemplate.spec.helm.chartRef

[↩ Parent](#clustertemplatespechelm)

chartRef is a reference to a source controller resource containing the Helm chart representing the template.

| Name           | Type   | Description                                                                                                         | Required |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent. *Enum*: OCIRepository, HelmChart, ExternalArtifact                                            | true     |
| **name**       | string | Name of the referent.                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                         | false    |
| **namespace**  | string | Namespace of the referent, defaults to the namespace of the Kubernetes resource object that contains the reference. | false    |

### ClusterTemplate.spec.helm.chartSource

[↩ Parent](#clustertemplatespechelm)

chartSource is a source of a Helm chart representing the template.

| Name                                                                        | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                        | Required |
| --------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deploymentType**                                                          | enum   | deploymentType is the type of the deployment. This field is ignored, when ResourceSpec is used as part of Helm chart configuration. *Enum*: Local, Remote *Default*: Remote                                                                                                                                                                                                                                                        | false    |
| **[localSourceRef](#clustertemplatespechelmchartsourcelocalsourceref)**     | object | localSourceRef is the local source of the kustomize manifest.                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **path**                                                                    | string | path to the directory containing the resource manifest.                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **[remoteSourceSpec](#clustertemplatespechelmchartsourceremotesourcespec)** | object | remoteSourceSpec is the remote source of the kustomize manifest. *Validations*:- has(self.git) ? (!has(self.bucket) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.bucket) ? (!has(self.git) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.oci) ? (!has(self.git) && !has(self.bucket)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.git) |          |

### ClusterTemplate.spec.helm.chartSource.localSourceRef

[↩ Parent](#clustertemplatespechelmchartsource)

localSourceRef is the local source of the kustomize manifest.

| Name          | Type   | Description                                                                                                                                                                                                                                                                                                                                                           | Required |
| ------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**      | enum   | kind is the kind of the local source. *Enum*: ConfigMap, Secret, GitRepository, Bucket, OCIRepository                                                                                                                                                                                                                                                                 | true     |
| **name**      | string | name is the name of the local source.                                                                                                                                                                                                                                                                                                                                 | true     |
| **namespace** | string | namespace is the namespace of the local source. Cross-namespace references are only allowed when the Kind is one of [github.com/fluxcd/source-controller/api/v1.GitRepository], [github.com/fluxcd/source-controller/api/v1.Bucket] or [github.com/fluxcd/source-controller/api/v1.OCIRepository]. If the Kind is ConfigMap or Secret, the namespace will be ignored. | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec

[↩ Parent](#clustertemplatespechelmchartsource)

remoteSourceSpec is the remote source of the kustomize manifest.

| Name                                                                    | Type   | Description                                                                                   | Required |
| ----------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------- | -------- |
| **[bucket](#clustertemplatespechelmchartsourceremotesourcespecbucket)** | object | bucket is the definition of bucket source. *Validations*:- self.provider == 'aws'             |          |
| **[git](#clustertemplatespechelmchartsourceremotesourcespecgit)**       | object | git is the definition of git repository source. *Validations*:- !has(self.serviceAccountName) |          |
| **[oci](#clustertemplatespechelmchartsourceremotesourcespecoci)**       | object | oci is the definition of OCI repository source.                                               | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.bucket

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespec)

bucket is the definition of bucket source.

| Name                                                                                          | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| --------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **bucketName**                                                                                | string  | BucketName is the name of the object storage bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **endpoint**                                                                                  | string  | Endpoint is the object storage address the BucketName is located at.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **interval**                                                                                  | string  | Interval at which the Bucket Endpoint is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                                                                            | true     |
| **[certSecretRef](#clustertemplatespechelmchartsourceremotesourcespecbucketcertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `generic` provider. | false    |
| **ignore**                                                                                    | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                                                                             | false    |
| **insecure**                                                                                  | boolean | Insecure allows connecting to a non-TLS HTTP Endpoint.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **prefix**                                                                                    | string  | Prefix to use for server-side filtering of files in the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **provider**                                                                                  | enum    | Provider of the object storage bucket. Defaults to 'generic', which expects an S3 (API) compatible object storage. *Enum*: generic, aws, gcp, azure *Default*: generic                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#clustertemplatespechelmchartsourceremotesourcespecbucketproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.                                                                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **region**                                                                                    | string  | Region of the Endpoint where the BucketName is located in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **[secretRef](#clustertemplatespechelmchartsourceremotesourcespecbucketsecretref)**           | object  | SecretRef specifies the Secret containing authentication credentials for the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **serviceAccountName**                                                                        | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the bucket. This field is only supported for the 'gcp' and 'aws' providers. For more information about workload identity: https://fluxcd.io/flux/components/source/buckets/#workload-identity                                                                                                                                                                                                                                                                       | false    |
| **[sts](#clustertemplatespechelmchartsourceremotesourcespecbucketsts)**                       | object  | STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider. This field is only supported for the `aws` and `generic` providers.                                                                                                                                                                                                                                                                                                                                    | false    |
| **suspend**                                                                                   | boolean | Suspend tells the controller to suspend the reconciliation of this Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **timeout**                                                                                   | string  | Timeout for fetch operations, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.certSecretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecbucket)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `generic` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.proxySecretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecbucket)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.secretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecbucket)

SecretRef specifies the Secret containing authentication credentials for the Bucket.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecbucket)

STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider.

This field is only supported for the `aws` and `generic` providers.

| Name                                                                                           | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Required |
| ---------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **endpoint**                                                                                   | string | Endpoint is the HTTP/S endpoint of the Security Token Service from where temporary credentials will be fetched.                                                                                                                                                                                                                                                                                                                                                                                                                                             | true     |
| **provider**                                                                                   | enum   | Provider of the Security Token Service. *Enum*: aws, ldap                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | true     |
| **[certSecretRef](#clustertemplatespechelmchartsourceremotesourcespecbucketstscertsecretref)** | object | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `ldap` provider. | false    |
| **[secretRef](#clustertemplatespechelmchartsourceremotesourcespecbucketstssecretref)**         | object | SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.                                                                                                                                                                                                                                                                                                                                                     | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts.certSecretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecbucketsts)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts.secretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecbucketsts)

SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.git

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespec)

git is the definition of git repository source.

| Name                                                                                       | Type     | Description                                                                                                                                                                                                                                                                                                         | Required |
| ------------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                               | string   | Interval at which the GitRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                     | true     |
| **url**                                                                                    | string   | URL specifies the Git repository URL, it can be an HTTP/S or SSH address.                                                                                                                                                                                                                                           | true     |
| **ignore**                                                                                 | string   | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                        | false    |
| **[include](#clustertemplatespechelmchartsourceremotesourcespecgitincludeindex)**          | []object | Include specifies a list of GitRepository resources which Artifacts should be included in the Artifact produced for this GitRepository.                                                                                                                                                                             | false    |
| **provider**                                                                               | enum     | Provider used for authentication, can be 'aws', 'azure', 'github', 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, github                                                                                                                                                        | false    |
| **[proxySecretRef](#clustertemplatespechelmchartsourceremotesourcespecgitproxysecretref)** | object   | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.                                                                                                                                                                                              | false    |
| **recurseSubmodules**                                                                      | boolean  | RecurseSubmodules enables the initialization of all submodules within the GitRepository as cloned from the URL, using their default settings.                                                                                                                                                                       | false    |
| **[ref](#clustertemplatespechelmchartsourceremotesourcespecgitref)**                       | object   | Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.                                                                                                                                                                                                          | false    |
| **[secretRef](#clustertemplatespechelmchartsourceremotesourcespecgitsecretref)**           | object   | SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields. | false    |
| **serviceAccountName**                                                                     | string   | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate to the GitRepository. This field is only supported for 'azure' and 'aws' providers.                                                                                                                                            | false    |
| **sparseCheckout**                                                                         | []string | SparseCheckout specifies a list of directories to checkout when cloning the repository. If specified, only these directories are included in the Artifact produced for this GitRepository.                                                                                                                          | false    |
| **suspend**                                                                                | boolean  | Suspend tells the controller to suspend the reconciliation of this GitRepository.                                                                                                                                                                                                                                   | false    |
| **timeout**                                                                                | string   | Timeout for Git operations like cloning, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                            | false    |
| **[verify](#clustertemplatespechelmchartsourceremotesourcespecgitverify)**                 | object   | Verification specifies the configuration to verify the Git commit signature(s).                                                                                                                                                                                                                                     | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.git.include[index]

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecgit)

GitRepositoryInclude specifies a local reference to a GitRepository which Artifact (sub-)contents must be included, and where they should be placed.

| Name                                                                                           | Type   | Description                                                                                  | Required |
| ---------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------- | -------- |
| **[repository](#clustertemplatespechelmchartsourceremotesourcespecgitincludeindexrepository)** | object | GitRepositoryRef specifies the GitRepository which Artifact contents must be included.       | true     |
| **fromPath**                                                                                   | string | FromPath specifies the path to copy contents from, defaults to the root of the Artifact.     | false    |
| **toPath**                                                                                     | string | ToPath specifies the path to copy contents to, defaults to the name of the GitRepositoryRef. | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.git.include[index].repository

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecgitincludeindex)

GitRepositoryRef specifies the GitRepository which Artifact contents must be included.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.git.proxySecretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecgit)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.git.ref

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecgit)

Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.

| Name       | Type   | Description                                                                                                                                                                                                                                                                         | Required |
| ---------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **branch** | string | Branch to check out, defaults to 'master' if no other field is defined.                                                                                                                                                                                                             | false    |
| **commit** | string | Commit SHA to check out, takes precedence over all reference fields. This can be combined with Branch to shallow clone the branch, in which the commit is expected to exist.                                                                                                        | false    |
| **name**   | string | Name of the reference to check out; takes precedence over Branch, Tag and SemVer. It must be a valid Git reference: https://git-scm.com/docs/git-check-ref-format#\_description Examples: "refs/heads/main", "refs/tags/v0.1.0", "refs/pull/420/head", "refs/merge-requests/1/head" | false    |
| **semver** | string | SemVer tag expression to check out, takes precedence over Tag.                                                                                                                                                                                                                      | false    |
| **tag**    | string | Tag to check out, takes precedence over Branch.                                                                                                                                                                                                                                     | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.git.secretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecgit)

SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.git.verify

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecgit)

Verification specifies the configuration to verify the Git commit signature(s).

| Name                                                                                   | Type   | Description                                                                                                                                                                                                                                                                                                    | Required |
| -------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[secretRef](#clustertemplatespechelmchartsourceremotesourcespecgitverifysecretref)** | object | SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.                                                                                       | true     |
| **mode**                                                                               | enum   | Mode specifies which Git object(s) should be verified. The variants "head" and "HEAD" both imply the same thing, i.e. verify the commit that the HEAD of the Git repository points to. The variant "head" solely exists to ensure backwards compatibility. *Enum*: head, HEAD, Tag, TagAndHEAD *Default*: HEAD | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.git.verify.secretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecgitverify)

SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespec)

oci is the definition of OCI repository source.

| Name                                                                                       | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                               | string  | Interval at which the OCIRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                   | true     |
| **url**                                                                                    | string  | URL is a reference to an OCI artifact repository hosted on a remote container registry.                                                                                                                                                                                                                                                                                                                                                                                                           | true     |
| **[certSecretRef](#clustertemplatespechelmchartsourceremotesourcespecocicertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. | false    |
| **ignore**                                                                                 | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                      | false    |
| **insecure**                                                                               | boolean | Insecure allows connecting to a non-TLS HTTP container registry.                                                                                                                                                                                                                                                                                                                                                                                                                                  | false    |
| **[layerSelector](#clustertemplatespechelmchartsourceremotesourcespecocilayerselector)**   | object  | LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.                                                                                                                                                                                                                                                                                                                                             | false    |
| **provider**                                                                               | enum    | The provider used for authentication, can be 'aws', 'azure', 'gcp' or 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, gcp *Default*: generic                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#clustertemplatespechelmchartsourceremotesourcespecociproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[ref](#clustertemplatespechelmchartsourceremotesourcespecociref)**                       | object  | The OCI reference to pull and monitor for changes, defaults to the latest tag.                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[secretRef](#clustertemplatespechelmchartsourceremotesourcespecocisecretref)**           | object  | SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.                                                                                                                                                                                                                                                                                                                                | false    |
| **serviceAccountName**                                                                     | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the image pull if the service account has attached pull secrets. For more information: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/#add-imagepullsecrets-to-a-service-account                                                                                                                                                                                         | false    |
| **suspend**                                                                                | boolean | This flag tells the controller to suspend the reconciliation of this source.                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **timeout**                                                                                | string  | The timeout for remote OCI Repository operations like pulling, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[verify](#clustertemplatespechelmchartsourceremotesourcespecociverify)**                 | object  | Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.                                                                                                                                                                                                                                                                                                                      | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.certSecretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecoci)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.layerSelector

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecoci)

LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.

| Name          | Type   | Description                                                                                                                                                                                                                                                 | Required |
| ------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **mediaType** | string | MediaType specifies the OCI media type of the layer which should be extracted from the OCI Artifact. The first layer matching this type is selected.                                                                                                        | false    |
| **operation** | enum   | Operation specifies how the selected layer should be processed. By default, the layer compressed content is extracted to storage. When the operation is set to 'copy', the layer compressed content is persisted to storage as it is. *Enum*: extract, copy | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.proxySecretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecoci)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.ref

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecoci)

The OCI reference to pull and monitor for changes, defaults to the latest tag.

| Name             | Type   | Description                                                                                                    | Required |
| ---------------- | ------ | -------------------------------------------------------------------------------------------------------------- | -------- |
| **digest**       | string | Digest is the image digest to pull, takes precedence over SemVer. The value should be in the format 'sha256:'. | false    |
| **semver**       | string | SemVer is the range of tags to pull selecting the latest within the range, takes precedence over Tag.          | false    |
| **semverFilter** | string | SemverFilter is a regex pattern to filter the tags within the SemVer range.                                    | false    |
| **tag**          | string | Tag is the image tag to pull, defaults to latest.                                                              | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.secretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecoci)

SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecoci)

Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.

| Name                                                                                                         | Type     | Description                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**                                                                                                 | enum     | Provider specifies the technology used to sign the OCI Artifact. *Enum*: cosign, notation *Default*: cosign                                                                                                                                                                       | true     |
| **[matchOIDCIdentity](#clustertemplatespechelmchartsourceremotesourcespecociverifymatchoidcidentityindex)**  | []object | MatchOIDCIdentity specifies the identity matching criteria to use while verifying an OCI artifact which was signed using Cosign keyless signing. The artifact's identity is deemed to be verified if any of the specified matchers match against the identity.                    | false    |
| **[secretRef](#clustertemplatespechelmchartsourceremotesourcespecociverifysecretref)**                       | object   | SecretRef specifies the Kubernetes Secret containing the trusted public keys.                                                                                                                                                                                                     | false    |
| **[trustedRootSecretRef](#clustertemplatespechelmchartsourceremotesourcespecociverifytrustedrootsecretref)** | object   | TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json". | false    |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.matchOIDCIdentity[index]

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecociverify)

OIDCIdentityMatch specifies options for verifying the certificate identity, i.e. the issuer and the subject of the certificate.

| Name        | Type   | Description                                                                                                                                                       | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **issuer**  | string | Issuer specifies the regex pattern to match against to verify the OIDC issuer in the Fulcio certificate. The pattern must be a valid Go regular expression.       | true     |
| **subject** | string | Subject specifies the regex pattern to match against to verify the identity subject in the Fulcio certificate. The pattern must be a valid Go regular expression. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.secretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecociverify)

SecretRef specifies the Kubernetes Secret containing the trusted public keys.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.trustedRootSecretRef

[↩ Parent](#clustertemplatespechelmchartsourceremotesourcespecociverify)

TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json".

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.spec.helm.chartSpec

[↩ Parent](#clustertemplatespechelm)

chartSpec defines the desired state of the HelmChart to be created by the controller

| Name                                                        | Type     | Description                                                                                                                                                                                                                                                                                                                                                  | Required |
| ----------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **chart**                                                   | string   | Chart is the name or path the Helm chart is available at in the SourceRef.                                                                                                                                                                                                                                                                                   | true     |
| **interval**                                                | string   | Interval at which the HelmChart SourceRef is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                            | true     |
| **[sourceRef](#clustertemplatespechelmchartspecsourceref)** | object   | SourceRef is the reference to the Source the chart is available at.                                                                                                                                                                                                                                                                                          | true     |
| **ignoreMissingValuesFiles**                                | boolean  | IgnoreMissingValuesFiles controls whether to silently ignore missing values files rather than failing.                                                                                                                                                                                                                                                       | false    |
| **reconcileStrategy**                                       | enum     | ReconcileStrategy determines what enables the creation of a new artifact. Valid values are ('ChartVersion', 'Revision'). See the documentation of the values for an explanation on their behavior. Defaults to ChartVersion when omitted. *Enum*: ChartVersion, Revision *Default*: ChartVersion                                                             | false    |
| **suspend**                                                 | boolean  | Suspend tells the controller to suspend the reconciliation of this source.                                                                                                                                                                                                                                                                                   | false    |
| **valuesFiles**                                             | []string | ValuesFiles is an alternative list of values files to use as the chart values (values.yaml is not included by default), expected to be a relative path in the SourceRef. Values files are merged in the order of this list with the last file overriding the first. Ignored when omitted.                                                                    | false    |
| **[verify](#clustertemplatespechelmchartspecverify)**       | object   | Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic. This field is only supported when using HelmRepository source with spec.type 'oci'. Chart dependencies, which are not bundled in the umbrella chart artifact, are not verified. | false    |
| **version**                                                 | string   | Version is the chart version semver expression, ignored for charts from GitRepository and Bucket sources. Defaults to latest when omitted. *Default*: \*                                                                                                                                                                                                     | false    |

### ClusterTemplate.spec.helm.chartSpec.sourceRef

[↩ Parent](#clustertemplatespechelmchartspec)

SourceRef is the reference to the Source the chart is available at.

| Name           | Type   | Description                                                                                                                         | Required |
| -------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent, valid values are ('HelmRepository', 'GitRepository', 'Bucket'). *Enum*: HelmRepository, GitRepository, Bucket | true     |
| **name**       | string | Name of the referent.                                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                                         | false    |

### ClusterTemplate.spec.helm.chartSpec.verify

[↩ Parent](#clustertemplatespechelmchartspec)

Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic. This field is only supported when using HelmRepository source with spec.type 'oci'. Chart dependencies, which are not bundled in the umbrella chart artifact, are not verified.

| Name                                                                                   | Type     | Description                                                                                                                                                                                                                                                    | Required |
| -------------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**                                                                           | enum     | Provider specifies the technology used to sign the OCI Artifact. *Enum*: cosign, notation *Default*: cosign                                                                                                                                                    | true     |
| **[matchOIDCIdentity](#clustertemplatespechelmchartspecverifymatchoidcidentityindex)** | []object | MatchOIDCIdentity specifies the identity matching criteria to use while verifying an OCI artifact which was signed using Cosign keyless signing. The artifact's identity is deemed to be verified if any of the specified matchers match against the identity. | false    |
| **[secretRef](#clustertemplatespechelmchartspecverifysecretref)**                      | object   | SecretRef specifies the Kubernetes Secret containing the trusted public keys.                                                                                                                                                                                  | false    |

### ClusterTemplate.spec.helm.chartSpec.verify.matchOIDCIdentity[index]

[↩ Parent](#clustertemplatespechelmchartspecverify)

OIDCIdentityMatch specifies options for verifying the certificate identity, i.e. the issuer and the subject of the certificate.

| Name        | Type   | Description                                                                                                                                                       | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **issuer**  | string | Issuer specifies the regex pattern to match against to verify the OIDC issuer in the Fulcio certificate. The pattern must be a valid Go regular expression.       | true     |
| **subject** | string | Subject specifies the regex pattern to match against to verify the identity subject in the Fulcio certificate. The pattern must be a valid Go regular expression. | true     |

### ClusterTemplate.spec.helm.chartSpec.verify.secretRef

[↩ Parent](#clustertemplatespechelmchartspecverify)

SecretRef specifies the Kubernetes Secret containing the trusted public keys.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ClusterTemplate.status

[↩ Parent](#clustertemplate)

status describes the observed state

| Name                                           | Type              | Description                                                                                                                                                                                                                                                                                              | Required |
| ---------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[chartRef](#clustertemplatestatuschartref)** | object            | chartRef is a reference to a source controller resource containing the Helm chart representing the template.                                                                                                                                                                                             | false    |
| **chartVersion**                               | string            | chartVersion represents the version of the Helm Chart associated with this template.                                                                                                                                                                                                                     | false    |
| **config**                                     | JSON              | config demonstrates available parameters for template customization, that can be used when creating ClusterDeployment objects.                                                                                                                                                                           | false    |
| **description**                                | string            | description contains information about the template.                                                                                                                                                                                                                                                     | false    |
| **k8sVersion**                                 | string            | k8sVersion is the exact Kubernetes version in SemVer format provided by this ClusterTemplate.                                                                                                                                                                                                            | false    |
| **observedGeneration**                         | integer           | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1                                                                                                                                                                                                                         | false    |
| **providerContracts**                          | map[string]string | providerContracts holds key-value pairs with compatibility [contract versions], where the key is the name of the provider, and the value is the provider contract version required to be supported by the provider. \[contract versions\]: https://cluster-api.sigs.k8s.io/developer/providers/contracts | false    |
| **providers**                                  | []string          | providers represent required CAPI providers.                                                                                                                                                                                                                                                             | false    |
| **schemaConfigMapName**                        | string            | schemaConfigMapName specifies the name of the ConfigMap that contains the JSON Schema definition for Helm Chart validation. The ConfigMap's namespace is either in the system namespace for [ProviderTemplate] or is inherited from either a [ClusterTemplate] or a [ServiceTemplate].                   | false    |
| **valid**                                      | boolean           | valid indicates whether the template passed validation or not.                                                                                                                                                                                                                                           | false    |
| **validationError**                            | string            | validationError provides information regarding issues encountered during template validation.                                                                                                                                                                                                            | false    |

### ClusterTemplate.status.chartRef

[↩ Parent](#clustertemplatestatus)

chartRef is a reference to a source controller resource containing the Helm chart representing the template.

| Name           | Type   | Description                                                                                                         | Required |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent. *Enum*: OCIRepository, HelmChart, ExternalArtifact                                            | true     |
| **name**       | string | Name of the referent.                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                         | false    |
| **namespace**  | string | Namespace of the referent, defaults to the namespace of the Kubernetes resource object that contains the reference. | false    |

## Credential

[↩ Parent](#k0rdentmirantiscomv1beta1)

Credential is the Schema for the credentials API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | Credential                                                                        | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#credentialspec)**                                                                             | object | spec defines the desired state                                                    | true     |
| **[status](#credentialstatus)**                                                                         | object | status describes the observed state                                               | false    |

### Credential.spec

[↩ Parent](#credential)

spec defines the desired state

| Name                                          | Type   | Description                                                                                                                                                   | Required |
| --------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[identityRef](#credentialspecidentityref)** | object | identityRef references the Credential identity                                                                                                                | true     |
| **description**                               | string | description of the [Credential] object                                                                                                                        | false    |
| **region**                                    | string | region specifies the region where [ClusterDeployment] resources using this [Credential] will be deployed *Validations*:- self == oldSelf: Region is immutable | false    |

### Credential.spec.identityRef

[↩ Parent](#credentialspec)

identityRef references the Credential identity

| Name                | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**      | string | API version of the referent.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |
| **fieldPath**       | string | If referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object. | false    |
| **kind**            | string | Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **name**            | string | Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **namespace**       | string | Namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **resourceVersion** | string | Specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **uid**             | string | UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### Credential.status

[↩ Parent](#credential)

status describes the observed state

| Name                                               | Type     | Description                                                            | Required |
| -------------------------------------------------- | -------- | ---------------------------------------------------------------------- | -------- |
| **[conditions](#credentialstatusconditionsindex)** | []object | conditions contains details for the current state of the [Credential]. | false    |
| **ready**                                          | boolean  | ready holds the readiness of [Credential]. *Default*: false            | false    |

### Credential.status.conditions[index]

[↩ Parent](#credentialstatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

## DataSource

[↩ Parent](#k0rdentmirantiscomv1beta1)

DataSource is the Schema for the datasources API

| Name                                                                                                    | Type   | Description                                                                                                             | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                                                            | true     |
| **kind**                                                                                                | string | DataSource                                                                                                              | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field.                                       | true     |
| **[spec](#datasourcespec)**                                                                             | object | spec defines the desired state *Validations*:- self == oldSelf: changing the spec is not supported, create a new object | true     |

### DataSource.spec

[↩ Parent](#datasource)

spec defines the desired state

| Name                                                            | Type     | Description                                                                                                                                                                                         | Required |
| --------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[auth](#datasourcespecauth)**                                 | object   | auth specifies the authentication configuration for accessing the data source. This field contains credentials required to establish a secure connection to the external data source.               | true     |
| **endpoints**                                                   | []string | endpoints contains one or more host/port pairs that clients should use to connect to the data source. Only IP:port or FQDN:port, no schema and/or parameters are required.                          | true     |
| **type**                                                        | enum     | type specifies the database type to connect to the data source. *Enum*: postgresql                                                                                                                  | true     |
| **[certificateAuthority](#datasourcespeccertificateauthority)** | object   | certificateAuthority optionally specifies the reference to a Secret containing the certificate authority (CA) certificate used to verify the data source's server certificate during TLS handshake. | false    |

### DataSource.spec.auth

[↩ Parent](#datasourcespec)

auth specifies the authentication configuration for accessing the data source. This field contains credentials required to establish a secure connection to the external data source.

| Name                                        | Type   | Description                                                                                                     | Required |
| ------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------- | -------- |
| **[password](#datasourcespecauthpassword)** | object | password is a reference to a secret key containing the password credential used for data source authentication. | true     |
| **[username](#datasourcespecauthusername)** | object | username is a reference to a secret key containing the username credential used for data source authentication. | true     |

### DataSource.spec.auth.password

[↩ Parent](#datasourcespecauth)

password is a reference to a secret key containing the password credential used for data source authentication.

| Name          | Type   | Description                                                                          | Required |
| ------------- | ------ | ------------------------------------------------------------------------------------ | -------- |
| **key**       | string | key is the name of the key for the given Secret reference where the value is stored. | true     |
| **name**      | string | name is unique within a namespace to reference a secret resource.                    | false    |
| **namespace** | string | namespace defines the space within which the secret name must be unique.             | false    |

### DataSource.spec.auth.username

[↩ Parent](#datasourcespecauth)

username is a reference to a secret key containing the username credential used for data source authentication.

| Name          | Type   | Description                                                                          | Required |
| ------------- | ------ | ------------------------------------------------------------------------------------ | -------- |
| **key**       | string | key is the name of the key for the given Secret reference where the value is stored. | true     |
| **name**      | string | name is unique within a namespace to reference a secret resource.                    | false    |
| **namespace** | string | namespace defines the space within which the secret name must be unique.             | false    |

### DataSource.spec.certificateAuthority

[↩ Parent](#datasourcespec)

certificateAuthority optionally specifies the reference to a Secret containing the certificate authority (CA) certificate used to verify the data source's server certificate during TLS handshake.

| Name          | Type   | Description                                                                          | Required |
| ------------- | ------ | ------------------------------------------------------------------------------------ | -------- |
| **key**       | string | key is the name of the key for the given Secret reference where the value is stored. | true     |
| **name**      | string | name is unique within a namespace to reference a secret resource.                    | false    |
| **namespace** | string | namespace defines the space within which the secret name must be unique.             | false    |

## ManagementBackup

[↩ Parent](#k0rdentmirantiscomv1beta1)

ManagementBackup is the Schema for the managementbackups API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ManagementBackup                                                                  | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#managementbackupspec)**                                                                       | object | spec defines the desired state                                                    | false    |
| **[status](#managementbackupstatus)**                                                                   | object | status describes the observed state                                               | false    |

### ManagementBackup.spec

[↩ Parent](#managementbackup)

spec defines the desired state

| Name                           | Type    | Description                                                                                                                                                                                           | Required |
| ------------------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **performOnManagementUpgrade** | boolean | performOnManagementUpgrade indicates that a single [ManagementBackup] should be created and stored in the [ManagementBackup] storage location if not default before the [Management] release upgrade. | false    |
| **schedule**                   | string  | schedule is a Cron expression defining when to run the scheduled [ManagementBackup]. If not set, the object is considered to be run only once.                                                        | false    |
| **storageLocation**            | string  | storageLocation is the name of a [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.StorageLocation] where the backup should be stored.                                                               | false    |

### ManagementBackup.status

[↩ Parent](#managementbackup)

status describes the observed state

| Name                                                | Type     | Description                                                                                                                             | Required |
| --------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **error**                                           | string   | error stores messages in case of failed backup creation.                                                                                | false    |
| **[lastBackup](#managementbackupstatuslastbackup)** | object   | lastBackup is the most recently created [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup].                                     | false    |
| **lastBackupName**                                  | string   | lastBackupName is the name of the most recently created [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup].                     | false    |
| **lastBackupTime**                                  | string   | lastBackupTime is the creation time of the most recent [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup]. *Format*: date-time  | false    |
| **nextAttempt**                                     | string   | nextAttempt indicates the time when the next backup will be created. Always absent for a single [ManagementBackup]. *Format*: date-time | false    |
| **region**                                          | string   | region reflects the name of a region for which the [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup] has been created.         | false    |
| **[regions](#managementbackupstatusregionsindex)**  | []object | regions contains the status of the last backups in the corresponding regions.                                                           | false    |

### ManagementBackup.status.lastBackup

[↩ Parent](#managementbackupstatus)

lastBackup is the most recently created [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup].

| Name                                                          | Type     | Description                                                                                                                                                                                                                                                           | Required |
| ------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **backupItemOperationsAttempted**                             | integer  | BackupItemOperationsAttempted is the total number of attempted async BackupItemAction operations for this backup.                                                                                                                                                     | false    |
| **backupItemOperationsCompleted**                             | integer  | BackupItemOperationsCompleted is the total number of successfully completed async BackupItemAction operations for this backup.                                                                                                                                        | false    |
| **backupItemOperationsFailed**                                | integer  | BackupItemOperationsFailed is the total number of async BackupItemAction operations for this backup which ended with an error.                                                                                                                                        | false    |
| **completionTimestamp**                                       | string   | CompletionTimestamp records the time a backup was completed. Completion time is recorded even on failed backups. Completion time is recorded before uploading the backup object. The server's time is used for CompletionTimestamps *Format*: date-time               | false    |
| **csiVolumeSnapshotsAttempted**                               | integer  | CSIVolumeSnapshotsAttempted is the total number of attempted CSI VolumeSnapshots for this backup.                                                                                                                                                                     | false    |
| **csiVolumeSnapshotsCompleted**                               | integer  | CSIVolumeSnapshotsCompleted is the total number of successfully completed CSI VolumeSnapshots for this backup.                                                                                                                                                        | false    |
| **errors**                                                    | integer  | Errors is a count of all error messages that were generated during execution of the backup. The actual errors are in the backup's log file in object storage.                                                                                                         | false    |
| **expiration**                                                | string   | Expiration is when this Backup is eligible for garbage-collection. *Format*: date-time                                                                                                                                                                                | false    |
| **failureReason**                                             | string   | FailureReason is an error that caused the entire backup to fail.                                                                                                                                                                                                      | false    |
| **formatVersion**                                             | string   | FormatVersion is the backup format version, including major, minor, and patch version.                                                                                                                                                                                | false    |
| **[hookStatus](#managementbackupstatuslastbackuphookstatus)** | object   | HookStatus contains information about the status of the hooks.                                                                                                                                                                                                        | false    |
| **phase**                                                     | enum     | Phase is the current state of the Backup. *Enum*: New, Queued, ReadyToStart, FailedValidation, InProgress, WaitingForPluginOperations, WaitingForPluginOperationsPartiallyFailed, Finalizing, FinalizingPartiallyFailed, Completed, PartiallyFailed, Failed, Deleting | false    |
| **[progress](#managementbackupstatuslastbackupprogress)**     | object   | Progress contains information about the backup's execution progress. Note that this information is best-effort only -- if Velero fails to update it during a backup for any reason, it may be inaccurate/stale.                                                       | false    |
| **queuePosition**                                             | integer  | QueuePosition is the position of the backup in the queue. Only relevant when Phase is "Queued"                                                                                                                                                                        | false    |
| **startTimestamp**                                            | string   | StartTimestamp records the time a backup was started. Separate from CreationTimestamp, since that value changes on restores. The server's time is used for StartTimestamps *Format*: date-time                                                                        | false    |
| **validationErrors**                                          | []string | ValidationErrors is a slice of all validation errors (if applicable).                                                                                                                                                                                                 | false    |
| **version**                                                   | integer  | Version is the backup format major version. Deprecated: Please see FormatVersion                                                                                                                                                                                      | false    |
| **volumeSnapshotsAttempted**                                  | integer  | VolumeSnapshotsAttempted is the total number of attempted volume snapshots for this backup.                                                                                                                                                                           | false    |
| **volumeSnapshotsCompleted**                                  | integer  | VolumeSnapshotsCompleted is the total number of successfully completed volume snapshots for this backup.                                                                                                                                                              | false    |
| **warnings**                                                  | integer  | Warnings is a count of all warning messages that were generated during execution of the backup. The actual warnings are in the backup's log file in object storage.                                                                                                   | false    |

### ManagementBackup.status.lastBackup.hookStatus

[↩ Parent](#managementbackupstatuslastbackup)

HookStatus contains information about the status of the hooks.

| Name               | Type    | Description                                                                                                                                                                                  | Required |
| ------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **hooksAttempted** | integer | HooksAttempted is the total number of attempted hooks Specifically, HooksAttempted represents the number of hooks that failed to execute and the number of hooks that executed successfully. | false    |
| **hooksFailed**    | integer | HooksFailed is the total number of hooks which ended with an error                                                                                                                           | false    |

### ManagementBackup.status.lastBackup.progress

[↩ Parent](#managementbackupstatuslastbackup)

Progress contains information about the backup's execution progress. Note that this information is best-effort only -- if Velero fails to update it during a backup for any reason, it may be inaccurate/stale.

| Name              | Type    | Description                                                                                                                                                                                                                                                                                   | Required |
| ----------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **itemsBackedUp** | integer | ItemsBackedUp is the number of items that have actually been written to the backup tarball so far.                                                                                                                                                                                            | false    |
| **totalItems**    | integer | TotalItems is the total number of items to be backed up. This number may change throughout the execution of the backup due to plugins that return additional related items to back up, the velero.io/exclude-from-backup label, and various other filters that happen as items are processed. | false    |

### ManagementBackup.status.regions[index]

[↩ Parent](#managementbackupstatus)

ManagementBackupSingleStatus defines the observed state of a single entry of [ManagementBackupStatus].

| Name                                                            | Type   | Description                                                                                                                             | Required |
| --------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **error**                                                       | string | error stores messages in case of failed backup creation.                                                                                | false    |
| **[lastBackup](#managementbackupstatusregionsindexlastbackup)** | object | lastBackup is the most recently created [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup].                                     | false    |
| **lastBackupName**                                              | string | lastBackupName is the name of the most recently created [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup].                     | false    |
| **lastBackupTime**                                              | string | lastBackupTime is the creation time of the most recent [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup]. *Format*: date-time  | false    |
| **nextAttempt**                                                 | string | nextAttempt indicates the time when the next backup will be created. Always absent for a single [ManagementBackup]. *Format*: date-time | false    |
| **region**                                                      | string | region reflects the name of a region for which the [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup] has been created.         | false    |

### ManagementBackup.status.regions[index].lastBackup

[↩ Parent](#managementbackupstatusregionsindex)

lastBackup is the most recently created [github.com/vmware-tanzu/velero/pkg/apis/velero/v1.Backup].

| Name                                                                      | Type     | Description                                                                                                                                                                                                                                                           | Required |
| ------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **backupItemOperationsAttempted**                                         | integer  | BackupItemOperationsAttempted is the total number of attempted async BackupItemAction operations for this backup.                                                                                                                                                     | false    |
| **backupItemOperationsCompleted**                                         | integer  | BackupItemOperationsCompleted is the total number of successfully completed async BackupItemAction operations for this backup.                                                                                                                                        | false    |
| **backupItemOperationsFailed**                                            | integer  | BackupItemOperationsFailed is the total number of async BackupItemAction operations for this backup which ended with an error.                                                                                                                                        | false    |
| **completionTimestamp**                                                   | string   | CompletionTimestamp records the time a backup was completed. Completion time is recorded even on failed backups. Completion time is recorded before uploading the backup object. The server's time is used for CompletionTimestamps *Format*: date-time               | false    |
| **csiVolumeSnapshotsAttempted**                                           | integer  | CSIVolumeSnapshotsAttempted is the total number of attempted CSI VolumeSnapshots for this backup.                                                                                                                                                                     | false    |
| **csiVolumeSnapshotsCompleted**                                           | integer  | CSIVolumeSnapshotsCompleted is the total number of successfully completed CSI VolumeSnapshots for this backup.                                                                                                                                                        | false    |
| **errors**                                                                | integer  | Errors is a count of all error messages that were generated during execution of the backup. The actual errors are in the backup's log file in object storage.                                                                                                         | false    |
| **expiration**                                                            | string   | Expiration is when this Backup is eligible for garbage-collection. *Format*: date-time                                                                                                                                                                                | false    |
| **failureReason**                                                         | string   | FailureReason is an error that caused the entire backup to fail.                                                                                                                                                                                                      | false    |
| **formatVersion**                                                         | string   | FormatVersion is the backup format version, including major, minor, and patch version.                                                                                                                                                                                | false    |
| **[hookStatus](#managementbackupstatusregionsindexlastbackuphookstatus)** | object   | HookStatus contains information about the status of the hooks.                                                                                                                                                                                                        | false    |
| **phase**                                                                 | enum     | Phase is the current state of the Backup. *Enum*: New, Queued, ReadyToStart, FailedValidation, InProgress, WaitingForPluginOperations, WaitingForPluginOperationsPartiallyFailed, Finalizing, FinalizingPartiallyFailed, Completed, PartiallyFailed, Failed, Deleting | false    |
| **[progress](#managementbackupstatusregionsindexlastbackupprogress)**     | object   | Progress contains information about the backup's execution progress. Note that this information is best-effort only -- if Velero fails to update it during a backup for any reason, it may be inaccurate/stale.                                                       | false    |
| **queuePosition**                                                         | integer  | QueuePosition is the position of the backup in the queue. Only relevant when Phase is "Queued"                                                                                                                                                                        | false    |
| **startTimestamp**                                                        | string   | StartTimestamp records the time a backup was started. Separate from CreationTimestamp, since that value changes on restores. The server's time is used for StartTimestamps *Format*: date-time                                                                        | false    |
| **validationErrors**                                                      | []string | ValidationErrors is a slice of all validation errors (if applicable).                                                                                                                                                                                                 | false    |
| **version**                                                               | integer  | Version is the backup format major version. Deprecated: Please see FormatVersion                                                                                                                                                                                      | false    |
| **volumeSnapshotsAttempted**                                              | integer  | VolumeSnapshotsAttempted is the total number of attempted volume snapshots for this backup.                                                                                                                                                                           | false    |
| **volumeSnapshotsCompleted**                                              | integer  | VolumeSnapshotsCompleted is the total number of successfully completed volume snapshots for this backup.                                                                                                                                                              | false    |
| **warnings**                                                              | integer  | Warnings is a count of all warning messages that were generated during execution of the backup. The actual warnings are in the backup's log file in object storage.                                                                                                   | false    |

### ManagementBackup.status.regions[index].lastBackup.hookStatus

[↩ Parent](#managementbackupstatusregionsindexlastbackup)

HookStatus contains information about the status of the hooks.

| Name               | Type    | Description                                                                                                                                                                                  | Required |
| ------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **hooksAttempted** | integer | HooksAttempted is the total number of attempted hooks Specifically, HooksAttempted represents the number of hooks that failed to execute and the number of hooks that executed successfully. | false    |
| **hooksFailed**    | integer | HooksFailed is the total number of hooks which ended with an error                                                                                                                           | false    |

### ManagementBackup.status.regions[index].lastBackup.progress

[↩ Parent](#managementbackupstatusregionsindexlastbackup)

Progress contains information about the backup's execution progress. Note that this information is best-effort only -- if Velero fails to update it during a backup for any reason, it may be inaccurate/stale.

| Name              | Type    | Description                                                                                                                                                                                                                                                                                   | Required |
| ----------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **itemsBackedUp** | integer | ItemsBackedUp is the number of items that have actually been written to the backup tarball so far.                                                                                                                                                                                            | false    |
| **totalItems**    | integer | TotalItems is the total number of items to be backed up. This number may change throughout the execution of the backup due to plugins that return additional related items to back up, the velero.io/exclude-from-backup label, and various other filters that happen as items are processed. | false    |

## Management

[↩ Parent](#k0rdentmirantiscomv1beta1)

Management is the Schema for the managements API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | Management                                                                        | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#managementspec)**                                                                             | object | spec defines the desired state                                                    | true     |
| **[status](#managementstatus)**                                                                         | object | status describes the observed state                                               | false    |

### Management.spec

[↩ Parent](#management)

spec defines the desired state

| Name                                           | Type     | Description                                                                                                                                                  | Required |
| ---------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **release**                                    | string   | release references the Release object.                                                                                                                       | true     |
| **[cleanup](#managementspeccleanup)**          | object   | cleanup configures CRD removal behaviour when the Management object is deleted. CRD deletion is issued without waiting for it to complete (fire-and-forget). | false    |
| **[core](#managementspeccore)**                | object   | core holds the core components that are mandatory. If not specified, will be populated with the default values.                                              | false    |
| **[providers](#managementspecprovidersindex)** | []object | providers is the list of enabled CAPI providers.                                                                                                             | false    |

### Management.spec.cleanup

[↩ Parent](#managementspec)

cleanup configures CRD removal behaviour when the Management object is deleted. CRD deletion is issued without waiting for it to complete (fire-and-forget).

| Name                 | Type    | Description                                                                                                                                                                                                                  | Required |
| -------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **capiProviderCRDs** | boolean | capiProviderCRDs indicates whether CRDs installed by the CAPI operator should be removed on Management deletion. Note: this removes all CAPI provider CRDs on the cluster, including any that were not installed by k0rdent. | false    |
| **k0rdentCRDs**      | boolean | k0rdentCRDs indicates whether k0rdent-owned CRDs should be removed when a Management is deleted. Note: this removes the Management CRD itself as part of the sweep.                                                          | false    |

### Management.spec.core

[↩ Parent](#managementspec)

core holds the core components that are mandatory. If not specified, will be populated with the default values.

| Name                                | Type   | Description                                                                             | Required |
| ----------------------------------- | ------ | --------------------------------------------------------------------------------------- | -------- |
| **[capi](#managementspeccorecapi)** | object | capi represents the core Cluster API component and references the Cluster API template. | false    |
| **[kcm](#managementspeccorekcm)**   | object | kcm represents the core KCM component and references the KCM template.                  | false    |

### Management.spec.core.capi

[↩ Parent](#managementspeccore)

capi represents the core Cluster API component and references the Cluster API template.

| Name         | Type   | Description                                                                                                                                                              | Required |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **config**   | JSON   | config allows to provide parameters for management component customization. If no Config provided, the field will be populated with the default values for the template. | false    |
| **template** | string | template is the name of the Template associated with this component. If not specified, will be taken from the Release object.                                            | false    |

### Management.spec.core.kcm

[↩ Parent](#managementspeccore)

kcm represents the core KCM component and references the KCM template.

| Name         | Type   | Description                                                                                                                                                              | Required |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **config**   | JSON   | config allows to provide parameters for management component customization. If no Config provided, the field will be populated with the default values for the template. | false    |
| **template** | string | template is the name of the Template associated with this component. If not specified, will be taken from the Release object.                                            | false    |

### Management.spec.providers[index]

[↩ Parent](#managementspec)

| Name         | Type   | Description                                                                                                                                                              | Required |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **name**     | string | name of the provider.                                                                                                                                                    | true     |
| **config**   | JSON   | config allows to provide parameters for management component customization. If no Config provided, the field will be populated with the default values for the template. | false    |
| **template** | string | template is the name of the Template associated with this component. If not specified, will be taken from the Release object.                                            | false    |

### Management.status

[↩ Parent](#management)

status describes the observed state

| Name                                               | Type                         | Description                                                                                                                                                                                                                                                                                                                                           | Required |
| -------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **availableProviders**                             | []string                     | availableProviders holds all available CAPI providers.                                                                                                                                                                                                                                                                                                | false    |
| **backupName**                                     | string                       | backupName is a name of the management cluster scheduled backup.                                                                                                                                                                                                                                                                                      | false    |
| **capiContracts**                                  | map[string]map[string]string | capiContracts holds compatibility [contract versions] for each CAPI provider in a key-value pairs, where the key is the core CAPI contract version, and the value is an underscore-delimited (\_) list of provider contract versions supported by the core CAPI. \[contract versions\]: https://cluster-api.sigs.k8s.io/developer/providers/contracts | false    |
| **[components](#managementstatuscomponentskey)**   | map[string]object            | components indicates the status of installed KCM components and CAPI providers.                                                                                                                                                                                                                                                                       | false    |
| **[conditions](#managementstatusconditionsindex)** | []object                     | conditions represents the observations of a Management's current state.                                                                                                                                                                                                                                                                               | false    |
| **observedGeneration**                             | integer                      | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1                                                                                                                                                                                                                                                                      | false    |
| **release**                                        | string                       | release indicates the current Release object.                                                                                                                                                                                                                                                                                                         | false    |

### Management.status.components[key]

[↩ Parent](#managementstatus)

ComponentStatus is the status of Management component installation

| Name                 | Type     | Description                                                          | Required |
| -------------------- | -------- | -------------------------------------------------------------------- | -------- |
| **error**            | string   | error stores as error message in case of failed installation         | false    |
| **exposedProviders** | []string | exposedProviders is a list of CAPI providers this component exposes  | false    |
| **success**          | boolean  | success represents if a component installation was successful        | false    |
| **template**         | string   | template is the name of the Template associated with this component. | false    |

### Management.status.conditions[index]

[↩ Parent](#managementstatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

## MultiClusterService

[↩ Parent](#k0rdentmirantiscomv1beta1)

MultiClusterService is the Schema for the multiclusterservices API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | MultiClusterService                                                               | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#multiclusterservicespec)**                                                                    | object | spec defines the desired state                                                    | false    |
| **[status](#multiclusterservicestatus)**                                                                | object | status describes the observed state                                               | false    |

### MultiClusterService.spec

[↩ Parent](#multiclusterservice)

spec defines the desired state

| Name                                                           | Type     | Description                                                                                                                                                                                                                                                                                                                                                            | Required |
| -------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[clusterSelector](#multiclusterservicespecclusterselector)** | object   | clusterSelector identifies target clusters to manage services on.                                                                                                                                                                                                                                                                                                      | false    |
| **dependsOn**                                                  | []string | dependsOn is a list of other MultiClusterServices this one depends on.                                                                                                                                                                                                                                                                                                 | false    |
| **keepServicesOnSelectorMismatch**                             | boolean  | keepServicesOnSelectorMismatch indicates whether ServiceSets owned by this MultiClusterService should be preserved on clusters whose labels no longer match ClusterSelector, including the case where ClusterSelector is cleared. When true, services already deployed on such clusters keep running, enabling per-cluster opt-in rollouts driven by selector changes. | false    |
| **[serviceSpec](#multiclusterservicespecservicespec)**         | object   | serviceSpec is spec related to deployment of services.                                                                                                                                                                                                                                                                                                                 | false    |

### MultiClusterService.spec.clusterSelector

[↩ Parent](#multiclusterservicespec)

clusterSelector identifies target clusters to manage services on.

| Name                                                                                 | Type              | Description                                                                                                                                                                                                                                                     | Required |
| ------------------------------------------------------------------------------------ | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[matchExpressions](#multiclusterservicespecclusterselectormatchexpressionsindex)** | []object          | matchExpressions is a list of label selector requirements. The requirements are ANDed.                                                                                                                                                                          | false    |
| **matchLabels**                                                                      | map[string]string | matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed. | false    |

### MultiClusterService.spec.clusterSelector.matchExpressions[index]

[↩ Parent](#multiclusterservicespecclusterselector)

A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.

| Name         | Type     | Description                                                                                                                                                                                                                                | Required |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **key**      | string   | key is the label key that the selector applies to.                                                                                                                                                                                         | true     |
| **operator** | string   | operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.                                                                                                                       | true     |
| **values**   | []string | values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch. | false    |

### MultiClusterService.spec.serviceSpec

[↩ Parent](#multiclusterservicespec)

serviceSpec is spec related to deployment of services.

| Name                                                                                     | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required |
| ---------------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **continueOnError**                                                                      | boolean  | continueOnError specifies if the services deployment should continue if an error occurs. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                                                           | false    |
| **[driftExclusions](#multiclusterservicespecservicespecdriftexclusionsindex)**           | []object | driftExclusions specifies specific configurations of resources to ignore for drift detection. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                                                      | false    |
| **[driftIgnore](#multiclusterservicespecservicespecdriftignoreindex)**                   | []object | driftIgnore specifies resources to ignore for drift detection. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **[policyRefs](#multiclusterservicespecservicespecpolicyrefsindex)**                     | []object | policyRefs references all the ConfigMaps/Secrets/Flux Sources containing kubernetes resources that need to be deployed in the target clusters. The values contained in those resources can be static or leverage Go templates for dynamic customization. When expressed as templates, the values are filled in using information from resources within the management cluster before deployment (Cluster and TemplateResourceRefs) Deprecated: use .provider.config field to define provider-specific configuration. | false    |
| **priority**                                                                             | integer  | priority sets the priority for the services defined in this spec. Higher value means higher priority and lower means lower. In case of conflict with another object managing the service, the one with higher priority will get to deploy its services. Deprecated: use .provider.config field to define provider-specific configuration. *Format*: int32 *Default*: 100 *Minimum*: 1 *Maximum*: 2.147483646e+09                                                                                                     | false    |
| **[provider](#multiclusterservicespecservicespecprovider)**                              | object   | provider is the definition of the provider to use to deploy services.                                                                                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **reload**                                                                               | boolean  | reload instances via rolling upgrade when a ConfigMap/Secret mounted as volume is modified. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                                                        | false    |
| **[services](#multiclusterservicespecservicespecservicesindex)**                         | []object | services is a list of services created via ServiceTemplates that could be installed on the target cluster.                                                                                                                                                                                                                                                                                                                                                                                                           | false    |
| **stopOnConflict**                                                                       | boolean  | stopOnConflict specifies what to do in case of a conflict. E.g. If another object is already managing a service. By default the remaining services will be deployed even if conflict is detected. If set to true, the deployment will stop after encountering the first conflict. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                  | false    |
| **syncMode**                                                                             | enum     | syncMode specifies how services are synced in the target cluster. Deprecated: use .provider.config field to define provider-specific configuration. *Enum*: OneTime, Continuous, ContinuousWithDriftDetection, DryRun *Default*: Continuous                                                                                                                                                                                                                                                                          | false    |
| **[templateResourceRefs](#multiclusterservicespecservicespectemplateresourcerefsindex)** | []object | templateResourceRefs is a list of resources to collect from the management cluster, the values from which can be used in templates. Deprecated: use .provider.config field to define provider-specific configuration.                                                                                                                                                                                                                                                                                                | false    |

### MultiClusterService.spec.serviceSpec.driftExclusions[index]

[↩ Parent](#multiclusterservicespecservicespec)

| Name                                                                        | Type     | Description                                                                        | Required |
| --------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- | -------- |
| **paths**                                                                   | []string | Paths is a slice of JSON6902 paths to exclude from configuration drift evaluation. | true     |
| **[target](#multiclusterservicespecservicespecdriftexclusionsindextarget)** | object   | Target points to the resources that the paths refers to.                           | false    |

### MultiClusterService.spec.serviceSpec.driftExclusions[index].target

[↩ Parent](#multiclusterservicespecservicespecdriftexclusionsindex)

Target points to the resources that the paths refers to.

| Name                   | Type   | Description                                                                                                                                                                                                                                                         | Required |
| ---------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **annotationSelector** | string | AnnotationSelector is a string that follows the label selection expression https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api It matches with the resource annotations.                                                                  | false    |
| **group**              | string | Group is the API group to select resources from. Together with Version and Kind it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |
| **kind**               | string | Kind of the API Group to select resources from. Together with Group and Version it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |
| **labelSelector**      | string | LabelSelector is a string that follows the label selection expression https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api It matches with the resource labels.                                                                            | false    |
| **name**               | string | Name to match resources with.                                                                                                                                                                                                                                       | false    |
| **namespace**          | string | Namespace to select resources from.                                                                                                                                                                                                                                 | false    |
| **version**            | string | Version of the API Group to select resources from. Together with Group and Kind it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |

### MultiClusterService.spec.serviceSpec.driftIgnore[index]

[↩ Parent](#multiclusterservicespecservicespec)

| Name                   | Type   | Description                                                                                                                                                                                                                                                         | Required |
| ---------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **annotationSelector** | string | AnnotationSelector is a string that follows the label selection expression https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api It matches with the resource annotations.                                                                  | false    |
| **group**              | string | Group is the API group to select resources from. Together with Version and Kind it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |
| **kind**               | string | Kind of the API Group to select resources from. Together with Group and Version it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |
| **labelSelector**      | string | LabelSelector is a string that follows the label selection expression https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#api It matches with the resource labels.                                                                            | false    |
| **name**               | string | Name to match resources with.                                                                                                                                                                                                                                       | false    |
| **namespace**          | string | Namespace to select resources from.                                                                                                                                                                                                                                 | false    |
| **version**            | string | Version of the API Group to select resources from. Together with Group and Kind it is capable of unambiguously identifying and/or selecting resources. https://github.com/kubernetes/community/blob/master/contributors/design-proposals/api-machinery/api-group.md | false    |

### MultiClusterService.spec.serviceSpec.policyRefs[index]

[↩ Parent](#multiclusterservicespecservicespec)

| Name                                                                         | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Required |
| ---------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deploymentType**                                                           | enum    | DeploymentType indicates whether resources need to be deployed into the management cluster (local) or the managed cluster (remote) *Enum*: Local, Remote *Default*: Remote                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **force**                                                                    | boolean | Force indicates whether Sveltos should delete and recreate a resource defined in this PolicyRef when an update is rejected with an error that only a delete+recreate can resolve (eg an invalid combination of fields, or a field enforced as immutable). By default, such errors are surfaced instead of recreating the resource. This applies to every resource produced by this PolicyRef. To force just one resource, regardless of this field's value, annotate that resource with projectsveltos.io/forceRecreate instead. *Default*: false         | false    |
| **kind**                                                                     | enum    | Kind of the resource. Supported kinds are: - ConfigMap/Secret - flux GitRepository;OCIRepository;Bucket Required when RemoteURL is not set. *Enum*: GitRepository, OCIRepository, Bucket, ConfigMap, Secret                                                                                                                                                                                                                                                                                                                                               | false    |
| **name**                                                                     | string  | Name of the referenced resource. Name can be expressed as a template and instantiate using any cluster field. Required when RemoteURL is not set.                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **namespace**                                                                | string  | Namespace of the referenced resource. For ClusterProfile namespace can be left empty. In such a case, namespace will be implicit set to cluster's namespace. For Profile namespace must be left empty. Profile namespace will be used. Namespace can be expressed as a template and instantiate using any cluster field. Not used when RemoteURL is set.                                                                                                                                                                                                  | false    |
| **optional**                                                                 | boolean | Optional indicates that the referenced resource is not mandatory. If set to true and the resource is not found, the error will be ignored, and Sveltos will continue processing other PolicyRefs. *Default*: false                                                                                                                                                                                                                                                                                                                                        | false    |
| **path**                                                                     | string  | Path to the directory containing the YAML files. Defaults to 'None', which translates to the root path of the SourceRef. Used only for GitRepository;OCIRepository;Bucket This value can be static or leverage Go templates for dynamic customization. When expressed as a template, it is filled in using information from resources within the management cluster before deployment (Cluster and TemplateResourceRefs)                                                                                                                                  | false    |
| **[remoteURL](#multiclusterservicespecservicespecpolicyrefsindexremoteurl)** | object  | RemoteURL configures fetching content from an HTTP/HTTPS endpoint or an OCI registry. When set, Kind/Name/Namespace must be omitted.                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **skipNamespaceCreation**                                                    | boolean | SkipNamespaceCreation indicates whether Sveltos should skip creating the namespace for namespaced resources defined in this PolicyRef. This field is ignored for cluster-scoped resources. By default, Sveltos attempts to get or create the target namespace if it does not exist. Setting this to true avoids those calls, which is necessary when Sveltos lacks permissions to manage namespaces at the cluster level. *Default*: false                                                                                                                | false    |
| **tier**                                                                     | integer | Tier controls the order of deployment for resources coming from different PolicyRefs within the same ClusterProfile or Profile. When two PolicyRefs attempt to deploy the same resource, the PolicyRef with the lowest Tier value takes priority and deploys/updates the resource. This priority mechanism is only checked after the parent ClusterProfile has won the primary conflict resolution against other ClusterProfiles. Higher Tier values represent lower priority. The default Tier value is 100. *Format*: int32 *Default*: 100 *Minimum*: 1 | false    |

### MultiClusterService.spec.serviceSpec.policyRefs[index].remoteURL

[↩ Parent](#multiclusterservicespecservicespecpolicyrefsindex)

RemoteURL configures fetching content from an HTTP/HTTPS endpoint or an OCI registry. When set, Kind/Name/Namespace must be omitted.

| Name                                                                                  | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Required |
| ------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **url**                                                                               | string  | URL is the remote source serving raw YAML/JSON content. Sveltos fetches the content on every reconciliation and redeploys if the content hash has changed. Supported schemes: "http://" or "https://" — HTTP/HTTPS endpoint returning a raw YAML/JSON document, a gzip-compressed document, an uncompressed tar, or a gzip-compressed tar of .yaml/.yml/.json files "oci://" — OCI registry artifact whose layers are accepted in the same shapes: raw YAML/JSON, gzip-compressed YAML/JSON, uncompressed tar, or gzip-compressed tar URL can be expressed as a template and instantiated using any cluster field, so a single profile can fetch different content for each matching cluster, e.g. "oci://registry.example/space/app-{{ .Cluster.metadata.name }}:latest". | true     |
| **insecureSkipTLSVerify**                                                             | boolean | InsecureSkipTLSVerify controls server certificate verification. Ignored if the referenced SecretRef provides a "caFile". *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | false    |
| **interval**                                                                          | string  | Interval defines how often Sveltos re-fetches the source to detect changes. Defaults to 5 minutes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **plainHTTP**                                                                         | boolean | PlainHTTP indicates to use insecure HTTP connections when URL uses the "oci://" scheme. Ignored for "http://"/"https://" URLs. *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **[secretRef](#multiclusterservicespecservicespecpolicyrefsindexremoteurlsecretref)** | object  | SecretRef references a Secret in the management cluster containing optional credentials for fetching the source. Both Name and Namespace must be set, allowing the Secret to live in any namespace (e.g. projectsveltos) so that a single Secret can be shared across clusters without replication. Supported Secret keys: "token" — Bearer token (Authorization: Bearer ) "username"+"password" — HTTP Basic Auth or OCI registry basic auth "caFile" — PEM-encoded CA certificate for TLS verification                                                                                                                                                                                                                                                                   | false    |
| **template**                                                                          | boolean | Template indicates that the fetched content is a Go template that must be instantiated using cluster fields and templateResourceRefs values before deployment. Equivalent to the projectsveltos.io/template annotation on a ConfigMap or Secret.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | false    |

### MultiClusterService.spec.serviceSpec.policyRefs[index].remoteURL.secretRef

[↩ Parent](#multiclusterservicespecservicespecpolicyrefsindexremoteurl)

SecretRef references a Secret in the management cluster containing optional credentials for fetching the source. Both Name and Namespace must be set, allowing the Secret to live in any namespace (e.g. projectsveltos) so that a single Secret can be shared across clusters without replication. Supported Secret keys: "token" — Bearer token (Authorization: Bearer ) "username"+"password" — HTTP Basic Auth or OCI registry basic auth "caFile" — PEM-encoded CA certificate for TLS verification

| Name          | Type   | Description                                                              | Required |
| ------------- | ------ | ------------------------------------------------------------------------ | -------- |
| **name**      | string | name is unique within a namespace to reference a secret resource.        | false    |
| **namespace** | string | namespace defines the space within which the secret name must be unique. | false    |

### MultiClusterService.spec.serviceSpec.provider

[↩ Parent](#multiclusterservicespecservicespec)

provider is the definition of the provider to use to deploy services.

| Name               | Type    | Description                                                                                                                                          | Required |
| ------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **config**         | JSON    | config is the provider-specific configuration applied to the produced objects.                                                                       | false    |
| **name**           | string  | name is the name of the [StateManagementProvider] object. *Validations*:- oldSelf == ''                                                              |          |
| **selfManagement** | boolean | selfManagement flag defines whether resources must be deployed to the management cluster itself. This field is ignored if set for ClusterDeployment. | false    |

### MultiClusterService.spec.serviceSpec.services[index]

[↩ Parent](#multiclusterservicespecservicespec)

Service represents a Service to be deployed.

| Name                                                                              | Type     | Description                                                                                                                               | Required |
| --------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **name**                                                                          | string   | name is the chart release.                                                                                                                | true     |
| **template**                                                                      | string   | template is a reference to a Template object located in the same namespace.                                                               | true     |
| **[dependsOn](#multiclusterservicespecservicespecservicesindexdependsonindex)**   | []object | dependsOn specifies a list of other services that this service depends on.                                                                | false    |
| **disable**                                                                       | boolean  | disable can be set to disable handling of this service.                                                                                   | false    |
| **helmAction**                                                                    | enum     | helmAction specifies the action to take on a Helm chart *Enum*: Install, Uninstall                                                        | false    |
| **[helmOptions](#multiclusterservicespecservicespecservicesindexhelmoptions)**    | object   | helmOptions are the options to be passed to the provider for helm installation or updates                                                 | false    |
| **namespace**                                                                     | string   | namespace is the namespace the release will be installed in. It will default to "default" if not provided. *Default*: default             | false    |
| **templateChain**                                                                 | string   | templateChain defines the ServiceTemplateChain object that will be used to deploy the service along with desired ServiceTemplate version. | false    |
| **values**                                                                        | string   | values is the helm values to be passed to the chart used by the template. The string type is used in order to allow for templating.       | false    |
| **[valuesFrom](#multiclusterservicespecservicespecservicesindexvaluesfromindex)** | []object | valuesFrom can reference a ConfigMap or Secret containing helm values.                                                                    | false    |
| **version**                                                                       | string   | version is the version of the service template.                                                                                           | false    |

### MultiClusterService.spec.serviceSpec.services[index].dependsOn[index]

[↩ Parent](#multiclusterservicespecservicespecservicesindex)

ServiceDependsOn identifies a service by its release name and namespace.

| Name          | Type   | Description                                           | Required |
| ------------- | ------ | ----------------------------------------------------- | -------- |
| **name**      | string | name is the release name on target cluster.           | true     |
| **namespace** | string | namespace is the release namespace on target cluster. | false    |

### MultiClusterService.spec.serviceSpec.services[index].helmOptions

[↩ Parent](#multiclusterservicespecservicespecservicesindex)

helmOptions are the options to be passed to the provider for helm installation or updates

| Name                                                                                                | Type              | Description                                                                                                                                                                                                                 | Required |
| --------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **atomic**                                                                                          | boolean           | atomic deletes the installation or upgrade on failure when set. The --wait flag will be set automatically if --atomic is used                                                                                               | false    |
| **createNamespace**                                                                                 | boolean           | createNamespace controls whether to create the release namespace Deprecated: use .installOptions.createNamespace instead.                                                                                                   | false    |
| **dependencyUpdate**                                                                                | boolean           | dependencyUpdate updates dependencies if they are missing before installing the chart                                                                                                                                       | false    |
| **description**                                                                                     | string            | description is the description of a Helm operation                                                                                                                                                                          | false    |
| **disableHooks**                                                                                    | boolean           | disableHooks prevents hooks from running during install, upgrade, or uninstall                                                                                                                                              | false    |
| **disableOpenAPIValidation**                                                                        | boolean           | disableOpenAPIValidation skips validation of rendered templates against the Kubernetes OpenAPI schema                                                                                                                       | false    |
| **enableClientCache**                                                                               | boolean           | enableClientCache is a flag to enable Helm client cache. If it is not specified, it will be set to false.                                                                                                                   | false    |
| **[installOptions](#multiclusterservicespecservicespecservicesindexhelmoptionsinstalloptions)**     | object            | installOptions are options specific to helm install                                                                                                                                                                         | false    |
| **labels**                                                                                          | map[string]string | labels that would be added to release metadata.                                                                                                                                                                             | false    |
| **replace**                                                                                         | boolean           | replace controls whether an existing release name can be reused Deprecated: use .installOptions.replace instead.                                                                                                            | false    |
| **skipCRDs**                                                                                        | boolean           | skipCRDs controls whether CRDs should be installed during install/upgrade operation. By default, CRDs are installed if not already present.                                                                                 | false    |
| **skipSchemaValidation**                                                                            | boolean           | skipSchemaValidation determines if JSON schema validation is disabled.                                                                                                                                                      | false    |
| **timeout**                                                                                         | string            | timeout is the time to wait for an individual Kubernetes operation such as a hook Job                                                                                                                                       | false    |
| **[uninstallOptions](#multiclusterservicespecservicespecservicesindexhelmoptionsuninstalloptions)** | object            | uninstallOptions are options specific to helm uninstall                                                                                                                                                                     | false    |
| **[upgradeOptions](#multiclusterservicespecservicespecservicesindexhelmoptionsupgradeoptions)**     | object            | upgradeOptions are options specific to helm upgrade                                                                                                                                                                         | false    |
| **wait**                                                                                            | boolean           | wait blocks until all Pods, PVCs, Services, and the minimum number of Pods of a Deployment, StatefulSet, or ReplicaSet are in a ready state before marking the release as successful. It will wait for as long as --timeout | false    |
| **waitForJobs**                                                                                     | boolean           | waitForJobs blocks until all Jobs complete before marking the release as successful when --wait is enabled. It will wait for as long as --timeout                                                                           | false    |

### MultiClusterService.spec.serviceSpec.services[index].helmOptions.installOptions

[↩ Parent](#multiclusterservicespecservicespecservicesindexhelmoptions)

installOptions are options specific to helm install

| Name                                | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Required |
| ----------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **createNamespace**                 | boolean | Create the release namespace if not present. Defaults to true *Default*: true                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **disableHooks**                    | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on install Default to false *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **recoverAfterConsecutiveFailures** | integer | RecoverAfterConsecutiveFailures is the number of consecutive install failures for this chart after which Sveltos uninstalls any existing release under this name before retrying, to clear potentially stale Helm release history that would otherwise keep blocking every subsequent install attempt. This only ever runs when there is no currently deployed release to protect: a release that is deployed, or mid-upgrade, or failed while already existing, is always retried through helm upgrade instead, never through this. It only applies to a release that was never successfully installed, or was already cleanly uninstalled. Default to 5 *Default*: 5 | false    |
| **replace**                         | boolean | Replaces if set indicates to replace an older release with this one *Default*: true                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **takeOwnership**                   | boolean | if set, install will ignore the check for helm annotations and take ownership of the existing resources *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |

### MultiClusterService.spec.serviceSpec.services[index].helmOptions.uninstallOptions

[↩ Parent](#multiclusterservicespecservicespecservicesindexhelmoptions)

uninstallOptions are options specific to helm uninstall

| Name                    | Type    | Description                                                                                                                                                                                                                 | Required |
| ----------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deletionPropagation** | enum    | DeletionPropagation *Enum*: orphan, foreground, background                                                                                                                                                                  | false    |
| **disableHooks**        | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on uninstall Default to false *Default*: false                      | false    |
| **keepHistory**         | boolean | When uninstall a chart with this flag, Helm removes the resources associated with the chart, but it keeps the release information. This allows to see details about the uninstalled release using the helm history command. | false    |

### MultiClusterService.spec.serviceSpec.services[index].helmOptions.upgradeOptions

[↩ Parent](#multiclusterservicespecservicespecservicesindexhelmoptions)

upgradeOptions are options specific to helm upgrade

| Name                     | Type    | Description                                                                                                                                                                                                                                                                                                                                 | Required |
| ------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **cleanupOnFail**        | boolean | CleanupOnFail will, if true, cause the upgrade to delete newly-created resources on a failed update. *Default*: false                                                                                                                                                                                                                       | false    |
| **disableHooks**         | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on upgrade Default to false *Default*: false                                                                                                                                        | false    |
| **force**                | boolean | Force will, if set to `true`, ignore certain warnings and perform the upgrade anyway. This should be used with caution. *Default*: false                                                                                                                                                                                                    | false    |
| **maxHistory**           | integer | MaxHistory limits the maximum number of revisions saved per release Default to 2 *Default*: 2                                                                                                                                                                                                                                               | false    |
| **recreate**             | boolean | Recreate will (if true) recreate pods after a rollback. Deprecated: This field is no longer supported *Default*: false                                                                                                                                                                                                                      | false    |
| **resetThenReuseValues** | boolean | ResetThenReuseValues will reset the values to the chart's built-ins then merge with user's last supplied values. *Default*: false                                                                                                                                                                                                           | false    |
| **resetValues**          | boolean | ResetValues will reset the values to the chart's built-ins rather than merging with existing. *Default*: false                                                                                                                                                                                                                              | false    |
| **reuseValues**          | boolean | ReuseValues copies values from the current release to a new release if the new release does not have any values. If the request already has values, or if there are no values in the current release, this does nothing. This is skipped if the ResetValues flag is set, in which case the request values are not altered. *Default*: false | false    |
| **subNotes**             | boolean | SubNotes determines whether sub-notes are rendered in the chart. *Default*: false                                                                                                                                                                                                                                                           | false    |
| **takeOwnership**        | boolean | if set, upgrade will ignore the check for helm annotations and take ownership of the existing resources *Default*: false                                                                                                                                                                                                                    | false    |
| **upgradeCRDs**          | boolean | UpgradeCRDs upgrade CRDs from the Helm Chart's crds directory By default, CRDs are not applied during Helm upgrade action by Helm https://helm.sh/docs/chart_best_practices/custom_resource_definitions/ *Default*: false                                                                                                                   | false    |

### MultiClusterService.spec.serviceSpec.services[index].valuesFrom[index]

[↩ Parent](#multiclusterservicespecservicespecservicesindex)

ValuesFrom is the source of the values to pass to the ServiceTemplate. The source can be a ConfigMap or a Secret located in the same namespace as the ServiceSet.

| Name     | Type   | Description                                               | Required |
| -------- | ------ | --------------------------------------------------------- | -------- |
| **kind** | enum   | kind is the kind of the source. *Enum*: ConfigMap, Secret | true     |
| **name** | string | name is the name of the source.                           | true     |

### MultiClusterService.spec.serviceSpec.templateResourceRefs[index]

[↩ Parent](#multiclusterservicespecservicespec)

| Name                                                                                 | Type     | Description                                                                                                                                                                                                                                                                                                                                                                | Required |
| ------------------------------------------------------------------------------------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **identifier**                                                                       | string   | Identifier is how the resource will be referred to in the template                                                                                                                                                                                                                                                                                                         | true     |
| **[resource](#multiclusterservicespecservicespectemplateresourcerefsindexresource)** | object   | Resource references a Kubernetes instance in the management cluster to fetch and use during template instantiation. For ClusterProfile namespace can be left empty. In such a case, namespace will be implicit set to cluster's namespace. Name and namespace can be expressed as a template and instantiate using any cluster field.                                      | true     |
| **ignoreStatusChanges**                                                              | boolean  | IgnoreStatusChanges indicates whether changes to the status of the referenced resource should be ignored. If set to true, only changes to the spec or metadata (generation change) will trigger a reconciliation. *Default*: false                                                                                                                                         | false    |
| **optional**                                                                         | boolean  | Optional indicates that the referenced resource is not mandatory. If set to true and the resource is not found, the error will be ignored, and Sveltos will continue processing other TemplateResourceRefs. *Default*: false                                                                                                                                               | false    |
| **watchFields**                                                                      | []string | WatchFields is an optional list of dot-separated field paths to include when computing the hash for this resource (e.g. "status.readyReplicas", "metadata.labels"). When non-empty, only the listed fields are hashed and IgnoreStatusChanges is ignored. Use this when you need to react to a specific field without being sensitive to every other change on the object. | false    |

### MultiClusterService.spec.serviceSpec.templateResourceRefs[index].resource

[↩ Parent](#multiclusterservicespecservicespectemplateresourcerefsindex)

Resource references a Kubernetes instance in the management cluster to fetch and use during template instantiation. For ClusterProfile namespace can be left empty. In such a case, namespace will be implicit set to cluster's namespace. Name and namespace can be expressed as a template and instantiate using any cluster field.

| Name                | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**      | string | API version of the referent.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |
| **fieldPath**       | string | If referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object. | false    |
| **kind**            | string | Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **name**            | string | Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **namespace**       | string | Namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **resourceVersion** | string | Specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **uid**             | string | UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### MultiClusterService.status

[↩ Parent](#multiclusterservice)

status describes the observed state

| Name                                                                            | Type     | Description                                                                        | Required |
| ------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- | -------- |
| **[conditions](#multiclusterservicestatusconditionsindex)**                     | []object | conditions contains details for the current state of the MultiClusterService.      | false    |
| **[matchingClusters](#multiclusterservicestatusmatchingclustersindex)**         | []object | matchingClusters contains a list of clusters matching MultiClusterService selector | false    |
| **observedGeneration**                                                          | integer  | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1   | false    |
| **[services](#multiclusterservicestatusservicesindex)**                         | []object | services contains details for the state of services.                               | false    |
| **[servicesUpgradePaths](#multiclusterservicestatusservicesupgradepathsindex)** | []object | servicesUpgradePaths contains details for the state of services upgrade paths.     | false    |

### MultiClusterService.status.conditions[index]

[↩ Parent](#multiclusterservicestatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

### MultiClusterService.status.matchingClusters[index]

[↩ Parent](#multiclusterservicestatus)

MatchingCluster is a cluster matching the given selector.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ---------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**         | string  | API version of the referent.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |
| **deployed**           | boolean | deployed indicates whether all services were successfully deployed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **fieldPath**          | string  | If referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object. | false    |
| **kind**               | string  | Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **lastTransitionTime** | string  | lastTransitionTime reflects when Deployed state was changed last time. *Format*: date-time                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **message**            | string  | message is a human-readable explanation of Reason.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | false    |
| **name**               | string  | Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **namespace**          | string  | Namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **reason**             | string  | reason is a brief machine-readable explanation for why services are not yet Deployed on this cluster, e.g. MultiClusterServiceDependencyNotReady when this MultiClusterService is waiting for a MultiClusterService it depends on to finish deploying its services here.                                                                                                                                                                                                                                                                                                                 | false    |
| **regional**           | boolean | regional indicates whether given cluster is regional.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **resourceVersion**    | string  | Specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **uid**                | string  | UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### MultiClusterService.status.services[index]

[↩ Parent](#multiclusterservicestatus)

ServiceState is the state of a Service

| Name                                                                     | Type     | Description                                                                                                                                                                                                                                                                                                                                | Required |
| ------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **lastStateTransitionTime**                                              | string   | lastStateTransitionTime is the time the State was last transitioned *Format*: date-time                                                                                                                                                                                                                                                    | true     |
| **name**                                                                 | string   | name is the name of the Service                                                                                                                                                                                                                                                                                                            | true     |
| **namespace**                                                            | string   | namespace is the namespace of the Service. Empty value means default namespace.                                                                                                                                                                                                                                                            | true     |
| **state**                                                                | enum     | state is the state of the Service *Enum*: Deployed, Provisioning, Failed, Pending, Deleting, Deleted                                                                                                                                                                                                                                       | true     |
| **template**                                                             | string   | template is the name of the ServiceTemplate used to deploy the Service                                                                                                                                                                                                                                                                     | true     |
| **type**                                                                 | enum     | type is the type of the deployment method for the Service *Enum*: Helm, Kustomize, Resource                                                                                                                                                                                                                                                | true     |
| **[conditions](#multiclusterservicestatusservicesindexconditionsindex)** | []object | conditions is a list of conditions for the Service                                                                                                                                                                                                                                                                                         | false    |
| **failureMessage**                                                       | string   | failureMessage is the reason why the Service failed to deploy                                                                                                                                                                                                                                                                              | false    |
| **lastDeployedHash**                                                     | string   | lastDeployedHash is the verifier's fingerprint of the provider-side configuration this service was most recently confirmed Deployed at. Used to recognise that a progressing state reported by the provider is transient noise from an unrelated apply (rather than a real change to this service) and to promote back to Deployed safely. | false    |
| **version**                                                              | string   | version is the version of the Service                                                                                                                                                                                                                                                                                                      | false    |

### MultiClusterService.status.services[index].conditions[index]

[↩ Parent](#multiclusterservicestatusservicesindex)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

### MultiClusterService.status.servicesUpgradePaths[index]

[↩ Parent](#multiclusterservicestatus)

ServiceUpgradePaths contains details for the state of service upgrade paths.

| Name                                                                                               | Type     | Description                                                             | Required |
| -------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------- | -------- |
| **name**                                                                                           | string   | name is the name of the service.                                        | true     |
| **namespace**                                                                                      | string   | namespace is the namespace of the service.                              | true     |
| **template**                                                                                       | string   | template is the name of the current service template.                   | true     |
| **[availableUpgrades](#multiclusterservicestatusservicesupgradepathsindexavailableupgradesindex)** | []object | availableUpgrades contains details for the state of available upgrades. | false    |

### MultiClusterService.status.servicesUpgradePaths[index].availableUpgrades[index]

[↩ Parent](#multiclusterservicestatusservicesupgradepathsindex)

UpgradePath contains details for the state of service upgrade paths.

| Name                                                                                                   | Type     | Description                                                                                                                                     | Required |
| ------------------------------------------------------------------------------------------------------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **upgradePaths**                                                                                       | []string | upgradePaths contains versions that the service can be upgraded to Deprecated: use Versions to define versions that service can be upgraded to. | false    |
| **[versions](#multiclusterservicestatusservicesupgradepathsindexavailableupgradesindexversionsindex)** | []object | versions contains the list of versions that service can be upgraded to.                                                                         | false    |

### MultiClusterService.status.servicesUpgradePaths[index].availableUpgrades[index].versions[index]

[↩ Parent](#multiclusterservicestatusservicesupgradepathsindexavailableupgradesindex)

AvailableUpgrade is the definition of the available upgrade for the Template

| Name        | Type   | Description                                                               | Required |
| ----------- | ------ | ------------------------------------------------------------------------- | -------- |
| **name**    | string | name is the name of the Template to which the upgrade is available.       | true     |
| **version** | string | version is the version of the Template to which the upgrade is available. | false    |

## ProviderTemplate

[↩ Parent](#k0rdentmirantiscomv1beta1)

ProviderTemplate is the Schema for the providertemplates API

| Name                                                                                                    | Type   | Description                                                                                                                                                                    | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                                                                                                                   | true     |
| **kind**                                                                                                | string | ProviderTemplate                                                                                                                                                               | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field.                                                                                              | true     |
| **[spec](#providertemplatespec)**                                                                       | object | spec defines the desired state *Validations*:- self == oldSelf: Spec is immutable - !has(self.helm.chartSource): .spec.helm.chartSource is not supported for ProviderTemplates | true     |
| **[status](#providertemplatestatus)**                                                                   | object | status describes the observed state                                                                                                                                            | false    |

### ProviderTemplate.spec

[↩ Parent](#providertemplate)

spec defines the desired state

| Name                                  | Type              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **capiContracts**                     | map[string]string | capiContracts contains the supported Cluster API contracts                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **[helm](#providertemplatespechelm)** | object            | helm defines the Helm chart backing the template *Validations*:- (has(self.chartSpec) ? (!has(self.chartSource) && !has(self.chartRef)): true): chartSpec, chartSource and chartRef are mutually exclusive - (has(self.chartSource) ? (!has(self.chartSpec) && !has(self.chartRef)): true): chartSpec, chartSource and chartRef are mutually exclusive - (has(self.chartRef) ? (!has(self.chartSpec) && !has(self.chartSource)): true): chartSpec, chartSource and chartRef are mutually exclusive - has(self.chartSpec) |          |
| **providers**                         | []string          | providers represent exposed CAPI providers. Should be set if not present in the Helm chart metadata.                                                                                                                                                                                                                                                                                                                                                                                                                     | false    |

### ProviderTemplate.spec.helm

[↩ Parent](#providertemplatespec)

helm defines the Helm chart backing the template

| Name                                                    | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[chartRef](#providertemplatespechelmchartref)**       | object | chartRef is a reference to a source controller resource containing the Helm chart representing the template.                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |
| **[chartSource](#providertemplatespechelmchartsource)** | object | chartSource is a source of a Helm chart representing the template. *Validations*:- has(self.localSourceRef) ? (self.localSourceRef.kind != 'Secret' && self.localSourceRef.kind != 'ConfigMap'): true: Secret and ConfigMap are not supported as Helm chart sources - has(self.localSourceRef) ? !has(self.remoteSourceSpec): true: LocalSource and RemoteSource are mutually exclusive. - has(self.remoteSourceSpec) ? !has(self.localSourceRef): true: LocalSource and RemoteSource are mutually exclusive. - has(self.localSourceRef) |          |
| **[chartSpec](#providertemplatespechelmchartspec)**     | object | chartSpec defines the desired state of the HelmChart to be created by the controller *Validations*:- !has(self.verify)                                                                                                                                                                                                                                                                                                                                                                                                                   |          |

### ProviderTemplate.spec.helm.chartRef

[↩ Parent](#providertemplatespechelm)

chartRef is a reference to a source controller resource containing the Helm chart representing the template.

| Name           | Type   | Description                                                                                                         | Required |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent. *Enum*: OCIRepository, HelmChart, ExternalArtifact                                            | true     |
| **name**       | string | Name of the referent.                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                         | false    |
| **namespace**  | string | Namespace of the referent, defaults to the namespace of the Kubernetes resource object that contains the reference. | false    |

### ProviderTemplate.spec.helm.chartSource

[↩ Parent](#providertemplatespechelm)

chartSource is a source of a Helm chart representing the template.

| Name                                                                         | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                        | Required |
| ---------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deploymentType**                                                           | enum   | deploymentType is the type of the deployment. This field is ignored, when ResourceSpec is used as part of Helm chart configuration. *Enum*: Local, Remote *Default*: Remote                                                                                                                                                                                                                                                        | false    |
| **[localSourceRef](#providertemplatespechelmchartsourcelocalsourceref)**     | object | localSourceRef is the local source of the kustomize manifest.                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **path**                                                                     | string | path to the directory containing the resource manifest.                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **[remoteSourceSpec](#providertemplatespechelmchartsourceremotesourcespec)** | object | remoteSourceSpec is the remote source of the kustomize manifest. *Validations*:- has(self.git) ? (!has(self.bucket) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.bucket) ? (!has(self.git) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.oci) ? (!has(self.git) && !has(self.bucket)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.git) |          |

### ProviderTemplate.spec.helm.chartSource.localSourceRef

[↩ Parent](#providertemplatespechelmchartsource)

localSourceRef is the local source of the kustomize manifest.

| Name          | Type   | Description                                                                                                                                                                                                                                                                                                                                                           | Required |
| ------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**      | enum   | kind is the kind of the local source. *Enum*: ConfigMap, Secret, GitRepository, Bucket, OCIRepository                                                                                                                                                                                                                                                                 | true     |
| **name**      | string | name is the name of the local source.                                                                                                                                                                                                                                                                                                                                 | true     |
| **namespace** | string | namespace is the namespace of the local source. Cross-namespace references are only allowed when the Kind is one of [github.com/fluxcd/source-controller/api/v1.GitRepository], [github.com/fluxcd/source-controller/api/v1.Bucket] or [github.com/fluxcd/source-controller/api/v1.OCIRepository]. If the Kind is ConfigMap or Secret, the namespace will be ignored. | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec

[↩ Parent](#providertemplatespechelmchartsource)

remoteSourceSpec is the remote source of the kustomize manifest.

| Name                                                                     | Type   | Description                                                                                   | Required |
| ------------------------------------------------------------------------ | ------ | --------------------------------------------------------------------------------------------- | -------- |
| **[bucket](#providertemplatespechelmchartsourceremotesourcespecbucket)** | object | bucket is the definition of bucket source. *Validations*:- self.provider == 'aws'             |          |
| **[git](#providertemplatespechelmchartsourceremotesourcespecgit)**       | object | git is the definition of git repository source. *Validations*:- !has(self.serviceAccountName) |          |
| **[oci](#providertemplatespechelmchartsourceremotesourcespecoci)**       | object | oci is the definition of OCI repository source.                                               | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.bucket

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespec)

bucket is the definition of bucket source.

| Name                                                                                           | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ---------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **bucketName**                                                                                 | string  | BucketName is the name of the object storage bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **endpoint**                                                                                   | string  | Endpoint is the object storage address the BucketName is located at.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **interval**                                                                                   | string  | Interval at which the Bucket Endpoint is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                                                                            | true     |
| **[certSecretRef](#providertemplatespechelmchartsourceremotesourcespecbucketcertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `generic` provider. | false    |
| **ignore**                                                                                     | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                                                                             | false    |
| **insecure**                                                                                   | boolean | Insecure allows connecting to a non-TLS HTTP Endpoint.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **prefix**                                                                                     | string  | Prefix to use for server-side filtering of files in the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **provider**                                                                                   | enum    | Provider of the object storage bucket. Defaults to 'generic', which expects an S3 (API) compatible object storage. *Enum*: generic, aws, gcp, azure *Default*: generic                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#providertemplatespechelmchartsourceremotesourcespecbucketproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.                                                                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **region**                                                                                     | string  | Region of the Endpoint where the BucketName is located in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **[secretRef](#providertemplatespechelmchartsourceremotesourcespecbucketsecretref)**           | object  | SecretRef specifies the Secret containing authentication credentials for the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **serviceAccountName**                                                                         | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the bucket. This field is only supported for the 'gcp' and 'aws' providers. For more information about workload identity: https://fluxcd.io/flux/components/source/buckets/#workload-identity                                                                                                                                                                                                                                                                       | false    |
| **[sts](#providertemplatespechelmchartsourceremotesourcespecbucketsts)**                       | object  | STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider. This field is only supported for the `aws` and `generic` providers.                                                                                                                                                                                                                                                                                                                                    | false    |
| **suspend**                                                                                    | boolean | Suspend tells the controller to suspend the reconciliation of this Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **timeout**                                                                                    | string  | Timeout for fetch operations, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.certSecretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecbucket)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `generic` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.proxySecretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecbucket)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.secretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecbucket)

SecretRef specifies the Secret containing authentication credentials for the Bucket.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecbucket)

STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider.

This field is only supported for the `aws` and `generic` providers.

| Name                                                                                            | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Required |
| ----------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **endpoint**                                                                                    | string | Endpoint is the HTTP/S endpoint of the Security Token Service from where temporary credentials will be fetched.                                                                                                                                                                                                                                                                                                                                                                                                                                             | true     |
| **provider**                                                                                    | enum   | Provider of the Security Token Service. *Enum*: aws, ldap                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | true     |
| **[certSecretRef](#providertemplatespechelmchartsourceremotesourcespecbucketstscertsecretref)** | object | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `ldap` provider. | false    |
| **[secretRef](#providertemplatespechelmchartsourceremotesourcespecbucketstssecretref)**         | object | SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.                                                                                                                                                                                                                                                                                                                                                     | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts.certSecretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecbucketsts)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts.secretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecbucketsts)

SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.git

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespec)

git is the definition of git repository source.

| Name                                                                                        | Type     | Description                                                                                                                                                                                                                                                                                                         | Required |
| ------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                                | string   | Interval at which the GitRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                     | true     |
| **url**                                                                                     | string   | URL specifies the Git repository URL, it can be an HTTP/S or SSH address.                                                                                                                                                                                                                                           | true     |
| **ignore**                                                                                  | string   | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                        | false    |
| **[include](#providertemplatespechelmchartsourceremotesourcespecgitincludeindex)**          | []object | Include specifies a list of GitRepository resources which Artifacts should be included in the Artifact produced for this GitRepository.                                                                                                                                                                             | false    |
| **provider**                                                                                | enum     | Provider used for authentication, can be 'aws', 'azure', 'github', 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, github                                                                                                                                                        | false    |
| **[proxySecretRef](#providertemplatespechelmchartsourceremotesourcespecgitproxysecretref)** | object   | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.                                                                                                                                                                                              | false    |
| **recurseSubmodules**                                                                       | boolean  | RecurseSubmodules enables the initialization of all submodules within the GitRepository as cloned from the URL, using their default settings.                                                                                                                                                                       | false    |
| **[ref](#providertemplatespechelmchartsourceremotesourcespecgitref)**                       | object   | Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.                                                                                                                                                                                                          | false    |
| **[secretRef](#providertemplatespechelmchartsourceremotesourcespecgitsecretref)**           | object   | SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields. | false    |
| **serviceAccountName**                                                                      | string   | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate to the GitRepository. This field is only supported for 'azure' and 'aws' providers.                                                                                                                                            | false    |
| **sparseCheckout**                                                                          | []string | SparseCheckout specifies a list of directories to checkout when cloning the repository. If specified, only these directories are included in the Artifact produced for this GitRepository.                                                                                                                          | false    |
| **suspend**                                                                                 | boolean  | Suspend tells the controller to suspend the reconciliation of this GitRepository.                                                                                                                                                                                                                                   | false    |
| **timeout**                                                                                 | string   | Timeout for Git operations like cloning, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                            | false    |
| **[verify](#providertemplatespechelmchartsourceremotesourcespecgitverify)**                 | object   | Verification specifies the configuration to verify the Git commit signature(s).                                                                                                                                                                                                                                     | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.git.include[index]

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecgit)

GitRepositoryInclude specifies a local reference to a GitRepository which Artifact (sub-)contents must be included, and where they should be placed.

| Name                                                                                            | Type   | Description                                                                                  | Required |
| ----------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------- | -------- |
| **[repository](#providertemplatespechelmchartsourceremotesourcespecgitincludeindexrepository)** | object | GitRepositoryRef specifies the GitRepository which Artifact contents must be included.       | true     |
| **fromPath**                                                                                    | string | FromPath specifies the path to copy contents from, defaults to the root of the Artifact.     | false    |
| **toPath**                                                                                      | string | ToPath specifies the path to copy contents to, defaults to the name of the GitRepositoryRef. | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.git.include[index].repository

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecgitincludeindex)

GitRepositoryRef specifies the GitRepository which Artifact contents must be included.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.git.proxySecretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecgit)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.git.ref

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecgit)

Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.

| Name       | Type   | Description                                                                                                                                                                                                                                                                         | Required |
| ---------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **branch** | string | Branch to check out, defaults to 'master' if no other field is defined.                                                                                                                                                                                                             | false    |
| **commit** | string | Commit SHA to check out, takes precedence over all reference fields. This can be combined with Branch to shallow clone the branch, in which the commit is expected to exist.                                                                                                        | false    |
| **name**   | string | Name of the reference to check out; takes precedence over Branch, Tag and SemVer. It must be a valid Git reference: https://git-scm.com/docs/git-check-ref-format#\_description Examples: "refs/heads/main", "refs/tags/v0.1.0", "refs/pull/420/head", "refs/merge-requests/1/head" | false    |
| **semver** | string | SemVer tag expression to check out, takes precedence over Tag.                                                                                                                                                                                                                      | false    |
| **tag**    | string | Tag to check out, takes precedence over Branch.                                                                                                                                                                                                                                     | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.git.secretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecgit)

SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.git.verify

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecgit)

Verification specifies the configuration to verify the Git commit signature(s).

| Name                                                                                    | Type   | Description                                                                                                                                                                                                                                                                                                    | Required |
| --------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[secretRef](#providertemplatespechelmchartsourceremotesourcespecgitverifysecretref)** | object | SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.                                                                                       | true     |
| **mode**                                                                                | enum   | Mode specifies which Git object(s) should be verified. The variants "head" and "HEAD" both imply the same thing, i.e. verify the commit that the HEAD of the Git repository points to. The variant "head" solely exists to ensure backwards compatibility. *Enum*: head, HEAD, Tag, TagAndHEAD *Default*: HEAD | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.git.verify.secretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecgitverify)

SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespec)

oci is the definition of OCI repository source.

| Name                                                                                        | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                                | string  | Interval at which the OCIRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                   | true     |
| **url**                                                                                     | string  | URL is a reference to an OCI artifact repository hosted on a remote container registry.                                                                                                                                                                                                                                                                                                                                                                                                           | true     |
| **[certSecretRef](#providertemplatespechelmchartsourceremotesourcespecocicertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. | false    |
| **ignore**                                                                                  | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                      | false    |
| **insecure**                                                                                | boolean | Insecure allows connecting to a non-TLS HTTP container registry.                                                                                                                                                                                                                                                                                                                                                                                                                                  | false    |
| **[layerSelector](#providertemplatespechelmchartsourceremotesourcespecocilayerselector)**   | object  | LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.                                                                                                                                                                                                                                                                                                                                             | false    |
| **provider**                                                                                | enum    | The provider used for authentication, can be 'aws', 'azure', 'gcp' or 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, gcp *Default*: generic                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#providertemplatespechelmchartsourceremotesourcespecociproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[ref](#providertemplatespechelmchartsourceremotesourcespecociref)**                       | object  | The OCI reference to pull and monitor for changes, defaults to the latest tag.                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[secretRef](#providertemplatespechelmchartsourceremotesourcespecocisecretref)**           | object  | SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.                                                                                                                                                                                                                                                                                                                                | false    |
| **serviceAccountName**                                                                      | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the image pull if the service account has attached pull secrets. For more information: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/#add-imagepullsecrets-to-a-service-account                                                                                                                                                                                         | false    |
| **suspend**                                                                                 | boolean | This flag tells the controller to suspend the reconciliation of this source.                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **timeout**                                                                                 | string  | The timeout for remote OCI Repository operations like pulling, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[verify](#providertemplatespechelmchartsourceremotesourcespecociverify)**                 | object  | Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.                                                                                                                                                                                                                                                                                                                      | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.certSecretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecoci)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.layerSelector

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecoci)

LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.

| Name          | Type   | Description                                                                                                                                                                                                                                                 | Required |
| ------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **mediaType** | string | MediaType specifies the OCI media type of the layer which should be extracted from the OCI Artifact. The first layer matching this type is selected.                                                                                                        | false    |
| **operation** | enum   | Operation specifies how the selected layer should be processed. By default, the layer compressed content is extracted to storage. When the operation is set to 'copy', the layer compressed content is persisted to storage as it is. *Enum*: extract, copy | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.proxySecretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecoci)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.ref

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecoci)

The OCI reference to pull and monitor for changes, defaults to the latest tag.

| Name             | Type   | Description                                                                                                    | Required |
| ---------------- | ------ | -------------------------------------------------------------------------------------------------------------- | -------- |
| **digest**       | string | Digest is the image digest to pull, takes precedence over SemVer. The value should be in the format 'sha256:'. | false    |
| **semver**       | string | SemVer is the range of tags to pull selecting the latest within the range, takes precedence over Tag.          | false    |
| **semverFilter** | string | SemverFilter is a regex pattern to filter the tags within the SemVer range.                                    | false    |
| **tag**          | string | Tag is the image tag to pull, defaults to latest.                                                              | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.secretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecoci)

SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecoci)

Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.

| Name                                                                                                          | Type     | Description                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**                                                                                                  | enum     | Provider specifies the technology used to sign the OCI Artifact. *Enum*: cosign, notation *Default*: cosign                                                                                                                                                                       | true     |
| **[matchOIDCIdentity](#providertemplatespechelmchartsourceremotesourcespecociverifymatchoidcidentityindex)**  | []object | MatchOIDCIdentity specifies the identity matching criteria to use while verifying an OCI artifact which was signed using Cosign keyless signing. The artifact's identity is deemed to be verified if any of the specified matchers match against the identity.                    | false    |
| **[secretRef](#providertemplatespechelmchartsourceremotesourcespecociverifysecretref)**                       | object   | SecretRef specifies the Kubernetes Secret containing the trusted public keys.                                                                                                                                                                                                     | false    |
| **[trustedRootSecretRef](#providertemplatespechelmchartsourceremotesourcespecociverifytrustedrootsecretref)** | object   | TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json". | false    |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.matchOIDCIdentity[index]

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecociverify)

OIDCIdentityMatch specifies options for verifying the certificate identity, i.e. the issuer and the subject of the certificate.

| Name        | Type   | Description                                                                                                                                                       | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **issuer**  | string | Issuer specifies the regex pattern to match against to verify the OIDC issuer in the Fulcio certificate. The pattern must be a valid Go regular expression.       | true     |
| **subject** | string | Subject specifies the regex pattern to match against to verify the identity subject in the Fulcio certificate. The pattern must be a valid Go regular expression. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.secretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecociverify)

SecretRef specifies the Kubernetes Secret containing the trusted public keys.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.trustedRootSecretRef

[↩ Parent](#providertemplatespechelmchartsourceremotesourcespecociverify)

TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json".

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.spec.helm.chartSpec

[↩ Parent](#providertemplatespechelm)

chartSpec defines the desired state of the HelmChart to be created by the controller

| Name                                                         | Type     | Description                                                                                                                                                                                                                                                                                                                                                  | Required |
| ------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **chart**                                                    | string   | Chart is the name or path the Helm chart is available at in the SourceRef.                                                                                                                                                                                                                                                                                   | true     |
| **interval**                                                 | string   | Interval at which the HelmChart SourceRef is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                            | true     |
| **[sourceRef](#providertemplatespechelmchartspecsourceref)** | object   | SourceRef is the reference to the Source the chart is available at.                                                                                                                                                                                                                                                                                          | true     |
| **ignoreMissingValuesFiles**                                 | boolean  | IgnoreMissingValuesFiles controls whether to silently ignore missing values files rather than failing.                                                                                                                                                                                                                                                       | false    |
| **reconcileStrategy**                                        | enum     | ReconcileStrategy determines what enables the creation of a new artifact. Valid values are ('ChartVersion', 'Revision'). See the documentation of the values for an explanation on their behavior. Defaults to ChartVersion when omitted. *Enum*: ChartVersion, Revision *Default*: ChartVersion                                                             | false    |
| **suspend**                                                  | boolean  | Suspend tells the controller to suspend the reconciliation of this source.                                                                                                                                                                                                                                                                                   | false    |
| **valuesFiles**                                              | []string | ValuesFiles is an alternative list of values files to use as the chart values (values.yaml is not included by default), expected to be a relative path in the SourceRef. Values files are merged in the order of this list with the last file overriding the first. Ignored when omitted.                                                                    | false    |
| **[verify](#providertemplatespechelmchartspecverify)**       | object   | Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic. This field is only supported when using HelmRepository source with spec.type 'oci'. Chart dependencies, which are not bundled in the umbrella chart artifact, are not verified. | false    |
| **version**                                                  | string   | Version is the chart version semver expression, ignored for charts from GitRepository and Bucket sources. Defaults to latest when omitted. *Default*: \*                                                                                                                                                                                                     | false    |

### ProviderTemplate.spec.helm.chartSpec.sourceRef

[↩ Parent](#providertemplatespechelmchartspec)

SourceRef is the reference to the Source the chart is available at.

| Name           | Type   | Description                                                                                                                         | Required |
| -------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent, valid values are ('HelmRepository', 'GitRepository', 'Bucket'). *Enum*: HelmRepository, GitRepository, Bucket | true     |
| **name**       | string | Name of the referent.                                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                                         | false    |

### ProviderTemplate.spec.helm.chartSpec.verify

[↩ Parent](#providertemplatespechelmchartspec)

Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic. This field is only supported when using HelmRepository source with spec.type 'oci'. Chart dependencies, which are not bundled in the umbrella chart artifact, are not verified.

| Name                                                                                    | Type     | Description                                                                                                                                                                                                                                                    | Required |
| --------------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**                                                                            | enum     | Provider specifies the technology used to sign the OCI Artifact. *Enum*: cosign, notation *Default*: cosign                                                                                                                                                    | true     |
| **[matchOIDCIdentity](#providertemplatespechelmchartspecverifymatchoidcidentityindex)** | []object | MatchOIDCIdentity specifies the identity matching criteria to use while verifying an OCI artifact which was signed using Cosign keyless signing. The artifact's identity is deemed to be verified if any of the specified matchers match against the identity. | false    |
| **[secretRef](#providertemplatespechelmchartspecverifysecretref)**                      | object   | SecretRef specifies the Kubernetes Secret containing the trusted public keys.                                                                                                                                                                                  | false    |

### ProviderTemplate.spec.helm.chartSpec.verify.matchOIDCIdentity[index]

[↩ Parent](#providertemplatespechelmchartspecverify)

OIDCIdentityMatch specifies options for verifying the certificate identity, i.e. the issuer and the subject of the certificate.

| Name        | Type   | Description                                                                                                                                                       | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **issuer**  | string | Issuer specifies the regex pattern to match against to verify the OIDC issuer in the Fulcio certificate. The pattern must be a valid Go regular expression.       | true     |
| **subject** | string | Subject specifies the regex pattern to match against to verify the identity subject in the Fulcio certificate. The pattern must be a valid Go regular expression. | true     |

### ProviderTemplate.spec.helm.chartSpec.verify.secretRef

[↩ Parent](#providertemplatespechelmchartspecverify)

SecretRef specifies the Kubernetes Secret containing the trusted public keys.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ProviderTemplate.status

[↩ Parent](#providertemplate)

status describes the observed state

| Name                                            | Type              | Description                                                                                                                                                                                                                                                                            | Required |
| ----------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **capiContracts**                               | map[string]string | capiContracts contains the discovered Cluster API contracts                                                                                                                                                                                                                            | false    |
| **[chartRef](#providertemplatestatuschartref)** | object            | chartRef is a reference to a source controller resource containing the Helm chart representing the template.                                                                                                                                                                           | false    |
| **chartVersion**                                | string            | chartVersion represents the version of the Helm Chart associated with this template.                                                                                                                                                                                                   | false    |
| **config**                                      | JSON              | config demonstrates available parameters for template customization, that can be used when creating ClusterDeployment objects.                                                                                                                                                         | false    |
| **description**                                 | string            | description contains information about the template.                                                                                                                                                                                                                                   | false    |
| **observedGeneration**                          | integer           | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1                                                                                                                                                                                                       | false    |
| **providers**                                   | []string          | providers represent exposed CAPI providers.                                                                                                                                                                                                                                            | false    |
| **schemaConfigMapName**                         | string            | schemaConfigMapName specifies the name of the ConfigMap that contains the JSON Schema definition for Helm Chart validation. The ConfigMap's namespace is either in the system namespace for [ProviderTemplate] or is inherited from either a [ClusterTemplate] or a [ServiceTemplate]. | false    |
| **valid**                                       | boolean           | valid indicates whether the template passed validation or not.                                                                                                                                                                                                                         | false    |
| **validationError**                             | string            | validationError provides information regarding issues encountered during template validation.                                                                                                                                                                                          | false    |

### ProviderTemplate.status.chartRef

[↩ Parent](#providertemplatestatus)

chartRef is a reference to a source controller resource containing the Helm chart representing the template.

| Name           | Type   | Description                                                                                                         | Required |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent. *Enum*: OCIRepository, HelmChart, ExternalArtifact                                            | true     |
| **name**       | string | Name of the referent.                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                         | false    |
| **namespace**  | string | Namespace of the referent, defaults to the namespace of the Kubernetes resource object that contains the reference. | false    |

## RBACPolicy

[↩ Parent](#k0rdentmirantiscomv1beta1)

RBACPolicy is the Schema for the rbacpolicies API.

It is a role catalog: any number of [ClusterDeployment] objects in the same namespace opt in by setting spec.rbacPolicy to its name. For each entry in spec.bindings, the RBAC operator creates/updates a "k0rdent-" ClusterRoleBinding in each referencing ClusterDeployment's child cluster, using the kubeconfig generated by Cluster API.

Scope: cluster-scoped grants only. A binding always produces a ClusterRoleBinding, and may create or update a ClusterRole when rules are supplied. There is currently no way to express a namespaced grant ("project X gets edit in namespace Y") — no Role, no RoleBinding, no binding a subject to a Role — and no ServiceAccount subjects. Bind a cluster-wide role instead, or manage namespaced RBAC through a service.

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | RBACPolicy                                                                        | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#rbacpolicyspec)**                                                                             | object | spec defines the desired state of the RBACPolicy                                  | true     |

### RBACPolicy.spec

[↩ Parent](#rbacpolicy)

spec defines the desired state of the RBACPolicy

| Name                                         | Type     | Description                                                                                                                                                                          | Required |
| -------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **[bindings](#rbacpolicyspecbindingsindex)** | []object | bindings is the role catalog: each entry maps one ClusterRole to a set of subjects, materialized as a ClusterRoleBinding in the child cluster of each referencing ClusterDeployment. | true     |

### RBACPolicy.spec.bindings[index]

[↩ Parent](#rbacpolicyspec)

RBACPolicyBinding maps a single Kubernetes ClusterRole to the exact set of ClusterRoleBinding subjects that should be bound to it in the targeted child cluster.

| Name                                                      | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| --------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **clusterRole**                                           | string   | clusterRole is the name of the Kubernetes ClusterRole that Name is bound to in the child cluster. It may be a built-in ClusterRole (e.g. "admin", "edit", "view") or a custom one, either already present in the child cluster or defined inline via Rules.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | true     |
| **name**                                                  | string   | name identifies this binding within the policy (for example "compute-admin"). It is used to name the generated ClusterRoleBinding ("k0rdent-").                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | true     |
| **[subjects](#rbacpolicyspecbindingsindexsubjectsindex)** | []object | subjects is the ClusterRoleBinding subject list for this binding. See RBACPolicySubject.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | true     |
| **[rules](#rbacpolicyspecbindingsindexrulesindex)**       | []object | rules optionally supplies the PolicyRules for the ClusterRole named by ClusterRole, for the case where that ClusterRole does not already exist in the child cluster (e.g. a custom role). When set, the operator creates/updates that ClusterRole (with these rules) alongside the ClusterRoleBinding. Leave unset to bind to a ClusterRole that is expected to already exist (e.g. a built-in role) — the operator never modifies a ClusterRole it did not create. Arbitrary PolicyRules are accepted, wildcards included, and are applied through Cluster API's admin kubeconfig, so the in-cluster escalate/bind protections do not apply: creating an RBACPolicy is by design as privileged as owning the child clusters it reaches. | false    |

### RBACPolicy.spec.bindings[index].subjects[index]

[↩ Parent](#rbacpolicyspecbindingsindex)

RBACPolicySubject names one ClusterRoleBinding subject.

RBACPolicy makes no assumption about how (or whether) the child cluster's authentication is configured: Name is written verbatim by the author to match whatever that specific setup actually asserts (a ClusterAuthentication's JWT claim mapping, some other identity provider, or none at all) — for example "k0rdent:project:project-2:compute-admin".

| Name     | Type   | Description                                                                                                                                                              | Required |
| -------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **kind** | enum   | kind is the Kubernetes RBAC subject kind: "User" or "Group". ServiceAccount subjects are deliberately not supported, see the RBACPolicy doc comment. *Enum*: User, Group | true     |
| **name** | string | name is the exact subject name (see the RBACPolicySubject doc comment).                                                                                                  | true     |

### RBACPolicy.spec.bindings[index].rules[index]

[↩ Parent](#rbacpolicyspecbindingsindex)

PolicyRule holds information that describes a policy rule, but does not contain information about who the rule applies to or which namespace the rule applies to.

| Name                | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                | Required |
| ------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **verbs**           | []string | verbs is a list of Verbs that apply to ALL the ResourceKinds contained in this rule. '\*' represents all verbs.                                                                                                                                                                                                                                                                                            | true     |
| **apiGroups**       | []string | apiGroups is the name of the APIGroup that contains the resources. If multiple API groups are specified, any action requested against one of the enumerated resources in any API group will be allowed. "" represents the core API group and "\*" represents all API groups.                                                                                                                               | false    |
| **nonResourceURLs** | []string | nonResourceURLs is a set of partial urls that a user should have access to. \*s are allowed, but only as the full, final step in the path Since non-resource URLs are not namespaced, this field is only applicable for ClusterRoles referenced from a ClusterRoleBinding. Rules can either apply to API resources (such as "pods" or "secrets") or non-resource URL paths (such as "/api"), but not both. | false    |
| **resourceNames**   | []string | resourceNames is an optional white list of names that the rule applies to. An empty set means that everything is allowed.                                                                                                                                                                                                                                                                                  | false    |
| **resources**       | []string | resources is a list of resources this rule applies to. '\*' represents all resources.                                                                                                                                                                                                                                                                                                                      | false    |

## Region

[↩ Parent](#k0rdentmirantiscomv1beta1)

Region is the Schema for the regions API

| Name                                                                                                    | Type   | Description                                                                                                                                                    | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                                                                                                   | true     |
| **kind**                                                                                                | string | Region                                                                                                                                                         | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field.                                                                              | true     |
| **[spec](#regionspec)**                                                                                 | object | spec defines the desired state *Validations*:- has(self.kubeConfig) != has(self.clusterDeployment): exactly one of kubeConfig or clusterDeployment must be set | false    |
| **[status](#regionstatus)**                                                                             | object | status describes the observed state                                                                                                                            | false    |

### Region.spec

[↩ Parent](#region)

spec defines the desired state

| Name                                                  | Type     | Description                                                                                                                                                                                                               | Required |
| ----------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[clusterDeployment](#regionspecclusterdeployment)** | object   | clusterDeployment is the reference to the existing ClusterDeployment object to be onboarded as a regional cluster. *Validations*:- self == oldSelf: clusterDeployment is immutable                                        | false    |
| **[core](#regionspeccore)**                           | object   | core holds the core components that are mandatory. If not specified, will be populated with the default values.                                                                                                           | false    |
| **[kubeConfig](#regionspeckubeconfig)**               | object   | kubeConfig references the Secret containing the kubeconfig of the cluster being onboarded as a regional cluster. The Secret must reside in the system namespace. *Validations*:- self == oldSelf: kubeConfig is immutable | false    |
| **[providers](#regionspecprovidersindex)**            | []object | providers is the list of enabled CAPI providers.                                                                                                                                                                          | false    |

### Region.spec.clusterDeployment

[↩ Parent](#regionspec)

clusterDeployment is the reference to the existing ClusterDeployment object to be onboarded as a regional cluster.

| Name          | Type   | Description                                          | Required |
| ------------- | ------ | ---------------------------------------------------- | -------- |
| **name**      | string | name identifies the ClusterDeployment                | true     |
| **namespace** | string | namespace identifies the ClusterDeployment namespace | true     |

### Region.spec.core

[↩ Parent](#regionspec)

core holds the core components that are mandatory. If not specified, will be populated with the default values.

| Name                            | Type   | Description                                                                             | Required |
| ------------------------------- | ------ | --------------------------------------------------------------------------------------- | -------- |
| **[capi](#regionspeccorecapi)** | object | capi represents the core Cluster API component and references the Cluster API template. | false    |
| **[kcm](#regionspeccorekcm)**   | object | kcm represents the core KCM component and references the KCM template.                  | false    |

### Region.spec.core.capi

[↩ Parent](#regionspeccore)

capi represents the core Cluster API component and references the Cluster API template.

| Name         | Type   | Description                                                                                                                                                              | Required |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **config**   | JSON   | config allows to provide parameters for management component customization. If no Config provided, the field will be populated with the default values for the template. | false    |
| **template** | string | template is the name of the Template associated with this component. If not specified, will be taken from the Release object.                                            | false    |

### Region.spec.core.kcm

[↩ Parent](#regionspeccore)

kcm represents the core KCM component and references the KCM template.

| Name         | Type   | Description                                                                                                                                                              | Required |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **config**   | JSON   | config allows to provide parameters for management component customization. If no Config provided, the field will be populated with the default values for the template. | false    |
| **template** | string | template is the name of the Template associated with this component. If not specified, will be taken from the Release object.                                            | false    |

### Region.spec.kubeConfig

[↩ Parent](#regionspec)

kubeConfig references the Secret containing the kubeconfig of the cluster being onboarded as a regional cluster. The Secret must reside in the system namespace.

| Name     | Type   | Description                                                                           | Required |
| -------- | ------ | ------------------------------------------------------------------------------------- | -------- |
| **name** | string | Name of the Secret.                                                                   | true     |
| **key**  | string | Key in the Secret, when not specified an implementation-specific default key is used. | false    |

### Region.spec.providers[index]

[↩ Parent](#regionspec)

| Name         | Type   | Description                                                                                                                                                              | Required |
| ------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **name**     | string | name of the provider.                                                                                                                                                    | true     |
| **config**   | JSON   | config allows to provide parameters for management component customization. If no Config provided, the field will be populated with the default values for the template. | false    |
| **template** | string | template is the name of the Template associated with this component. If not specified, will be taken from the Release object.                                            | false    |

### Region.status

[↩ Parent](#region)

status describes the observed state

| Name                                           | Type                         | Description                                                                                                                                                                                                                                                                                                                                           | Required |
| ---------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **availableProviders**                         | []string                     | availableProviders holds all available CAPI providers.                                                                                                                                                                                                                                                                                                | false    |
| **capiContracts**                              | map[string]map[string]string | capiContracts holds compatibility [contract versions] for each CAPI provider in a key-value pairs, where the key is the core CAPI contract version, and the value is an underscore-delimited (\_) list of provider contract versions supported by the core CAPI. \[contract versions\]: https://cluster-api.sigs.k8s.io/developer/providers/contracts | false    |
| **[components](#regionstatuscomponentskey)**   | map[string]object            | components indicates the status of installed KCM components and CAPI providers.                                                                                                                                                                                                                                                                       | false    |
| **[conditions](#regionstatusconditionsindex)** | []object                     | conditions represents the observations of a Region's current state.                                                                                                                                                                                                                                                                                   | false    |
| **observedGeneration**                         | integer                      | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1                                                                                                                                                                                                                                                                      | false    |

### Region.status.components[key]

[↩ Parent](#regionstatus)

ComponentStatus is the status of Management component installation

| Name                 | Type     | Description                                                          | Required |
| -------------------- | -------- | -------------------------------------------------------------------- | -------- |
| **error**            | string   | error stores as error message in case of failed installation         | false    |
| **exposedProviders** | []string | exposedProviders is a list of CAPI providers this component exposes  | false    |
| **success**          | boolean  | success represents if a component installation was successful        | false    |
| **template**         | string   | template is the name of the Template associated with this component. | false    |

### Region.status.conditions[index]

[↩ Parent](#regionstatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

## Release

[↩ Parent](#k0rdentmirantiscomv1beta1)

Release is the Schema for the releases API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | Release                                                                           | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#releasespec)**                                                                                | object | spec defines the desired state                                                    | true     |
| **[status](#releasestatus)**                                                                            | object | status describes the observed state                                               | false    |

### Release.spec

[↩ Parent](#release)

spec defines the desired state

| Name                                        | Type     | Description                                                         | Required |
| ------------------------------------------- | -------- | ------------------------------------------------------------------- | -------- |
| **[capi](#releasespeccapi)**                | object   | capi references the Cluster API template.                           | true     |
| **[kcm](#releasespeckcm)**                  | object   | kcm references the KCM template.                                    | true     |
| **version**                                 | string   | version of the KCM Release in the semver format.                    | true     |
| **[providers](#releasespecprovidersindex)** | []object | providers contains a list of Providers associated with the Release. | false    |
| **[regional](#releasespecregional)**        | object   | regional references the KCM regional template.                      | false    |

### Release.spec.capi

[↩ Parent](#releasespec)

capi references the Cluster API template.

| Name         | Type   | Description                                                    | Required |
| ------------ | ------ | -------------------------------------------------------------- | -------- |
| **template** | string | template references the Template associated with the provider. | true     |

### Release.spec.kcm

[↩ Parent](#releasespec)

kcm references the KCM template.

| Name         | Type   | Description                                                    | Required |
| ------------ | ------ | -------------------------------------------------------------- | -------- |
| **template** | string | template references the Template associated with the provider. | true     |

### Release.spec.providers[index]

[↩ Parent](#releasespec)

| Name         | Type   | Description                                                    | Required |
| ------------ | ------ | -------------------------------------------------------------- | -------- |
| **name**     | string | name of the provider.                                          | true     |
| **template** | string | template references the Template associated with the provider. | true     |

### Release.spec.regional

[↩ Parent](#releasespec)

regional references the KCM regional template.

| Name         | Type   | Description                                                    | Required |
| ------------ | ------ | -------------------------------------------------------------- | -------- |
| **template** | string | template references the Template associated with the provider. | true     |

### Release.status

[↩ Parent](#release)

status describes the observed state

| Name                                            | Type     | Description                                                                           | Required |
| ----------------------------------------------- | -------- | ------------------------------------------------------------------------------------- | -------- |
| **[conditions](#releasestatusconditionsindex)** | []object | conditions contains details for the current state of the Release                      | false    |
| **observedGeneration**                          | integer  | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1      | false    |
| **ready**                                       | boolean  | ready indicates whether KCM is ready to be upgraded to this Release. *Default*: false | false    |

### Release.status.conditions[index]

[↩ Parent](#releasestatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

## ServiceSet

[↩ Parent](#k0rdentmirantiscomv1beta1)

ServiceSet is the Schema for the servicesets API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ServiceSet                                                                        | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#servicesetspec)**                                                                             | object | spec defines the desired state                                                    | true     |
| **[status](#servicesetstatus)**                                                                         | object | status describes the observed state                                               | false    |

### ServiceSet.spec

[↩ Parent](#serviceset)

spec defines the desired state

| Name                                         | Type     | Description                                                                                     | Required |
| -------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------- | -------- |
| **cluster**                                  | string   | cluster is the name of the ClusterDeployment. Empty value means self-managed cluster.           | true     |
| **[provider](#servicesetspecprovider)**      | object   | provider is the definition of the provider to use to deploy services defined in the ServiceSet. | true     |
| **multiClusterService**                      | string   | multiClusterService is the name of the MultiClusterService                                      | false    |
| **[services](#servicesetspecservicesindex)** | []object | services is the list of services to deploy.                                                     | false    |

### ServiceSet.spec.provider

[↩ Parent](#servicesetspec)

provider is the definition of the provider to use to deploy services defined in the ServiceSet.

| Name               | Type    | Description                                                                                                                                          | Required |
| ------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **config**         | JSON    | config is the provider-specific configuration applied to the produced objects.                                                                       | false    |
| **name**           | string  | name is the name of the [StateManagementProvider] object. *Validations*:- oldSelf == ''                                                              |          |
| **selfManagement** | boolean | selfManagement flag defines whether resources must be deployed to the management cluster itself. This field is ignored if set for ClusterDeployment. | false    |

### ServiceSet.spec.services[index]

[↩ Parent](#servicesetspec)

| Name                                                          | Type     | Description                                                                                                                                                                                                            | Required |
| ------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **name**                                                      | string   | name is the name of the service. If the ServiceTemplate is backed by Helm chart, then the name is the name of the Helm release.                                                                                        | true     |
| **namespace**                                                 | string   | namespace is the namespace where the service is deployed. If the ServiceTemplate is backed by Helm chart, then the namespace is the namespace where the Helm release is deployed. Empty value means default namespace. | true     |
| **template**                                                  | string   | template is the name of the ServiceTemplate to use to deploy the service.                                                                                                                                              | true     |
| **helmAction**                                                | enum     | helmAction specifies the action on a Helm chart *Enum*: Install, Uninstall                                                                                                                                             | false    |
| **[helmOptions](#servicesetspecservicesindexhelmoptions)**    | object   | helmOptions are the options to be passed to the provider for helm installation or updates                                                                                                                              | false    |
| **values**                                                    | string   | values is the values to pass to the ServiceTemplate.                                                                                                                                                                   | false    |
| **[valuesFrom](#servicesetspecservicesindexvaluesfromindex)** | []object | valuesFrom is the list of sources of the values to pass to the ServiceTemplate.                                                                                                                                        | false    |
| **version**                                                   | string   | version is the version of the service.                                                                                                                                                                                 | false    |

### ServiceSet.spec.services[index].helmOptions

[↩ Parent](#servicesetspecservicesindex)

helmOptions are the options to be passed to the provider for helm installation or updates

| Name                                                                            | Type              | Description                                                                                                                                                                                                                 | Required |
| ------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **atomic**                                                                      | boolean           | atomic deletes the installation or upgrade on failure when set. The --wait flag will be set automatically if --atomic is used                                                                                               | false    |
| **createNamespace**                                                             | boolean           | createNamespace controls whether to create the release namespace Deprecated: use .installOptions.createNamespace instead.                                                                                                   | false    |
| **dependencyUpdate**                                                            | boolean           | dependencyUpdate updates dependencies if they are missing before installing the chart                                                                                                                                       | false    |
| **description**                                                                 | string            | description is the description of a Helm operation                                                                                                                                                                          | false    |
| **disableHooks**                                                                | boolean           | disableHooks prevents hooks from running during install, upgrade, or uninstall                                                                                                                                              | false    |
| **disableOpenAPIValidation**                                                    | boolean           | disableOpenAPIValidation skips validation of rendered templates against the Kubernetes OpenAPI schema                                                                                                                       | false    |
| **enableClientCache**                                                           | boolean           | enableClientCache is a flag to enable Helm client cache. If it is not specified, it will be set to false.                                                                                                                   | false    |
| **[installOptions](#servicesetspecservicesindexhelmoptionsinstalloptions)**     | object            | installOptions are options specific to helm install                                                                                                                                                                         | false    |
| **labels**                                                                      | map[string]string | labels that would be added to release metadata.                                                                                                                                                                             | false    |
| **replace**                                                                     | boolean           | replace controls whether an existing release name can be reused Deprecated: use .installOptions.replace instead.                                                                                                            | false    |
| **skipCRDs**                                                                    | boolean           | skipCRDs controls whether CRDs should be installed during install/upgrade operation. By default, CRDs are installed if not already present.                                                                                 | false    |
| **skipSchemaValidation**                                                        | boolean           | skipSchemaValidation determines if JSON schema validation is disabled.                                                                                                                                                      | false    |
| **timeout**                                                                     | string            | timeout is the time to wait for an individual Kubernetes operation such as a hook Job                                                                                                                                       | false    |
| **[uninstallOptions](#servicesetspecservicesindexhelmoptionsuninstalloptions)** | object            | uninstallOptions are options specific to helm uninstall                                                                                                                                                                     | false    |
| **[upgradeOptions](#servicesetspecservicesindexhelmoptionsupgradeoptions)**     | object            | upgradeOptions are options specific to helm upgrade                                                                                                                                                                         | false    |
| **wait**                                                                        | boolean           | wait blocks until all Pods, PVCs, Services, and the minimum number of Pods of a Deployment, StatefulSet, or ReplicaSet are in a ready state before marking the release as successful. It will wait for as long as --timeout | false    |
| **waitForJobs**                                                                 | boolean           | waitForJobs blocks until all Jobs complete before marking the release as successful when --wait is enabled. It will wait for as long as --timeout                                                                           | false    |

### ServiceSet.spec.services[index].helmOptions.installOptions

[↩ Parent](#servicesetspecservicesindexhelmoptions)

installOptions are options specific to helm install

| Name                                | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Required |
| ----------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **createNamespace**                 | boolean | Create the release namespace if not present. Defaults to true *Default*: true                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **disableHooks**                    | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on install Default to false *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **recoverAfterConsecutiveFailures** | integer | RecoverAfterConsecutiveFailures is the number of consecutive install failures for this chart after which Sveltos uninstalls any existing release under this name before retrying, to clear potentially stale Helm release history that would otherwise keep blocking every subsequent install attempt. This only ever runs when there is no currently deployed release to protect: a release that is deployed, or mid-upgrade, or failed while already existing, is always retried through helm upgrade instead, never through this. It only applies to a release that was never successfully installed, or was already cleanly uninstalled. Default to 5 *Default*: 5 | false    |
| **replace**                         | boolean | Replaces if set indicates to replace an older release with this one *Default*: true                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **takeOwnership**                   | boolean | if set, install will ignore the check for helm annotations and take ownership of the existing resources *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |

### ServiceSet.spec.services[index].helmOptions.uninstallOptions

[↩ Parent](#servicesetspecservicesindexhelmoptions)

uninstallOptions are options specific to helm uninstall

| Name                    | Type    | Description                                                                                                                                                                                                                 | Required |
| ----------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deletionPropagation** | enum    | DeletionPropagation *Enum*: orphan, foreground, background                                                                                                                                                                  | false    |
| **disableHooks**        | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on uninstall Default to false *Default*: false                      | false    |
| **keepHistory**         | boolean | When uninstall a chart with this flag, Helm removes the resources associated with the chart, but it keeps the release information. This allows to see details about the uninstalled release using the helm history command. | false    |

### ServiceSet.spec.services[index].helmOptions.upgradeOptions

[↩ Parent](#servicesetspecservicesindexhelmoptions)

upgradeOptions are options specific to helm upgrade

| Name                     | Type    | Description                                                                                                                                                                                                                                                                                                                                 | Required |
| ------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **cleanupOnFail**        | boolean | CleanupOnFail will, if true, cause the upgrade to delete newly-created resources on a failed update. *Default*: false                                                                                                                                                                                                                       | false    |
| **disableHooks**         | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on upgrade Default to false *Default*: false                                                                                                                                        | false    |
| **force**                | boolean | Force will, if set to `true`, ignore certain warnings and perform the upgrade anyway. This should be used with caution. *Default*: false                                                                                                                                                                                                    | false    |
| **maxHistory**           | integer | MaxHistory limits the maximum number of revisions saved per release Default to 2 *Default*: 2                                                                                                                                                                                                                                               | false    |
| **recreate**             | boolean | Recreate will (if true) recreate pods after a rollback. Deprecated: This field is no longer supported *Default*: false                                                                                                                                                                                                                      | false    |
| **resetThenReuseValues** | boolean | ResetThenReuseValues will reset the values to the chart's built-ins then merge with user's last supplied values. *Default*: false                                                                                                                                                                                                           | false    |
| **resetValues**          | boolean | ResetValues will reset the values to the chart's built-ins rather than merging with existing. *Default*: false                                                                                                                                                                                                                              | false    |
| **reuseValues**          | boolean | ReuseValues copies values from the current release to a new release if the new release does not have any values. If the request already has values, or if there are no values in the current release, this does nothing. This is skipped if the ResetValues flag is set, in which case the request values are not altered. *Default*: false | false    |
| **subNotes**             | boolean | SubNotes determines whether sub-notes are rendered in the chart. *Default*: false                                                                                                                                                                                                                                                           | false    |
| **takeOwnership**        | boolean | if set, upgrade will ignore the check for helm annotations and take ownership of the existing resources *Default*: false                                                                                                                                                                                                                    | false    |
| **upgradeCRDs**          | boolean | UpgradeCRDs upgrade CRDs from the Helm Chart's crds directory By default, CRDs are not applied during Helm upgrade action by Helm https://helm.sh/docs/chart_best_practices/custom_resource_definitions/ *Default*: false                                                                                                                   | false    |

### ServiceSet.spec.services[index].valuesFrom[index]

[↩ Parent](#servicesetspecservicesindex)

ValuesFrom is the source of the values to pass to the ServiceTemplate. The source can be a ConfigMap or a Secret located in the same namespace as the ServiceSet.

| Name     | Type   | Description                                               | Required |
| -------- | ------ | --------------------------------------------------------- | -------- |
| **kind** | enum   | kind is the kind of the source. *Enum*: ConfigMap, Secret | true     |
| **name** | string | name is the name of the source.                           | true     |

### ServiceSet.status

[↩ Parent](#serviceset)

status describes the observed state

| Name                                               | Type     | Description                                                                  | Required |
| -------------------------------------------------- | -------- | ---------------------------------------------------------------------------- | -------- |
| **[cluster](#servicesetstatuscluster)**            | object   | cluster contains [k8s.io/api/core/v1.ObjectReference] to the cluster object. | false    |
| **[conditions](#servicesetstatusconditionsindex)** | []object | conditions is a list of conditions for the ServiceSet                        | false    |
| **deployed**                                       | boolean  | deployed indicates whether all services were successfully deployed           | false    |
| **[provider](#servicesetstatusprovider)**          | object   | provider is the state of the provider                                        | false    |
| **[services](#servicesetstatusservicesindex)**     | []object | services is a list of Service states in the ServiceSet                       | false    |

### ServiceSet.status.cluster

[↩ Parent](#servicesetstatus)

cluster contains [k8s.io/api/core/v1.ObjectReference] to the cluster object.

| Name                | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**      | string | API version of the referent.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |
| **fieldPath**       | string | If referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object. | false    |
| **kind**            | string | Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds                                                                                                                                                                                                                                                                                                                                                                                                                                                         | false    |
| **name**            | string | Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **namespace**       | string | Namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **resourceVersion** | string | Specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **uid**             | string | UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### ServiceSet.status.conditions[index]

[↩ Parent](#servicesetstatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

### ServiceSet.status.provider

[↩ Parent](#servicesetstatus)

provider is the state of the provider

| Name          | Type    | Description                                    | Required |
| ------------- | ------- | ---------------------------------------------- | -------- |
| **ready**     | boolean | ready is true if the provider is ready         | false    |
| **suspended** | boolean | suspended is true if the provider is suspended | false    |

### ServiceSet.status.services[index]

[↩ Parent](#servicesetstatus)

ServiceState is the state of a Service

| Name                                                            | Type     | Description                                                                                                                                                                                                                                                                                                                                | Required |
| --------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **lastStateTransitionTime**                                     | string   | lastStateTransitionTime is the time the State was last transitioned *Format*: date-time                                                                                                                                                                                                                                                    | true     |
| **name**                                                        | string   | name is the name of the Service                                                                                                                                                                                                                                                                                                            | true     |
| **namespace**                                                   | string   | namespace is the namespace of the Service. Empty value means default namespace.                                                                                                                                                                                                                                                            | true     |
| **state**                                                       | enum     | state is the state of the Service *Enum*: Deployed, Provisioning, Failed, Pending, Deleting, Deleted                                                                                                                                                                                                                                       | true     |
| **template**                                                    | string   | template is the name of the ServiceTemplate used to deploy the Service                                                                                                                                                                                                                                                                     | true     |
| **type**                                                        | enum     | type is the type of the deployment method for the Service *Enum*: Helm, Kustomize, Resource                                                                                                                                                                                                                                                | true     |
| **[conditions](#servicesetstatusservicesindexconditionsindex)** | []object | conditions is a list of conditions for the Service                                                                                                                                                                                                                                                                                         | false    |
| **failureMessage**                                              | string   | failureMessage is the reason why the Service failed to deploy                                                                                                                                                                                                                                                                              | false    |
| **lastDeployedHash**                                            | string   | lastDeployedHash is the verifier's fingerprint of the provider-side configuration this service was most recently confirmed Deployed at. Used to recognise that a progressing state reported by the provider is transient noise from an unrelated apply (rather than a real change to this service) and to promote back to Deployed safely. | false    |
| **version**                                                     | string   | version is the version of the Service                                                                                                                                                                                                                                                                                                      | false    |

### ServiceSet.status.services[index].conditions[index]

[↩ Parent](#servicesetstatusservicesindex)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

## ServiceTemplateChain

[↩ Parent](#k0rdentmirantiscomv1beta1)

ServiceTemplateChain is the Schema for the servicetemplatechains API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | ServiceTemplateChain                                                              | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#servicetemplatechainspec)**                                                                   | object | spec defines the desired state *Validations*:- self == oldSelf: Spec is immutable | false    |
| **[status](#servicetemplatechainstatus)**                                                               | object | status describes the observed state                                               | false    |

### ServiceTemplateChain.spec

[↩ Parent](#servicetemplatechain)

spec defines the desired state

| Name                                                                       | Type     | Description                                                                                                   | Required |
| -------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------- | -------- |
| **[supportedTemplates](#servicetemplatechainspecsupportedtemplatesindex)** | []object | supportedTemplates is the list of supported Templates definitions and all available upgrade sequences for it. | false    |

### ServiceTemplateChain.spec.supportedTemplates[index]

[↩ Parent](#servicetemplatechainspec)

SupportedTemplate is the supported Template definition and all available upgrade sequences for it

| Name                                                                                            | Type     | Description                                                                     | Required |
| ----------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------- | -------- |
| **name**                                                                                        | string   | name is the name of the Template.                                               | true     |
| **[availableUpgrades](#servicetemplatechainspecsupportedtemplatesindexavailableupgradesindex)** | []object | availableUpgrades is the list of available upgrades for the specified Template. | false    |

### ServiceTemplateChain.spec.supportedTemplates[index].availableUpgrades[index]

[↩ Parent](#servicetemplatechainspecsupportedtemplatesindex)

AvailableUpgrade is the definition of the available upgrade for the Template

| Name        | Type   | Description                                                               | Required |
| ----------- | ------ | ------------------------------------------------------------------------- | -------- |
| **name**    | string | name is the name of the Template to which the upgrade is available.       | true     |
| **version** | string | version is the version of the Template to which the upgrade is available. | false    |

### ServiceTemplateChain.status

[↩ Parent](#servicetemplatechain)

status describes the observed state

| Name                | Type    | Description                                                                                                                 | Required |
| ------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------- | -------- |
| **valid**           | boolean | valid indicates whether the chain is valid and can be considered when calculating available upgrade paths. *Default*: false | false    |
| **validationError** | string  | validationError provides information regarding issues encountered during templatechain validation.                          | false    |

## ServiceTemplate

[↩ Parent](#k0rdentmirantiscomv1beta1)

ServiceTemplate is the Schema for the servicetemplates API

| Name                                                                                                    | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | true     |
| **kind**                                                                                                | string | ServiceTemplate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field.                                                                                                                                                                                                                                                                                                                                                                                                               | true     |
| **[spec](#servicetemplatespec)**                                                                        | object | spec defines the desired state *Validations*:- self == oldSelf: Spec is immutable - has(self.helm) ? (!has(self.kustomize) && !has(self.resources)): true: Helm, Kustomize and Resources are mutually exclusive. - has(self.kustomize) ? (!has(self.helm) && !has(self.resources)): true: Helm, Kustomize and Resources are mutually exclusive. - has(self.resources) ? (!has(self.kustomize) && !has(self.helm)): true: Helm, Kustomize and Resources are mutually exclusive. - has(self.helm) |          |
| **[status](#servicetemplatestatus)**                                                                    | object | status describes the observed state                                                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |

### ServiceTemplate.spec

[↩ Parent](#servicetemplate)

spec defines the desired state

| Name                                               | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Required |
| -------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[helm](#servicetemplatespechelm)**               | object | helm contains the Helm chart information for the template. *Validations*:- (has(self.chartSpec) ? (!has(self.chartSource) && !has(self.chartRef)): true): chartSpec, chartSource and chartRef are mutually exclusive - (has(self.chartSource) ? (!has(self.chartSpec) && !has(self.chartRef)): true): chartSpec, chartSource and chartRef are mutually exclusive - (has(self.chartRef) ? (!has(self.chartSpec) && !has(self.chartSource)): true): chartSpec, chartSource and chartRef are mutually exclusive - has(self.chartSpec) |          |
| **[helmOptions](#servicetemplatespechelmoptions)** | object | helmOptions are the global options to use when installing or updating the helm chart.                                                                                                                                                                                                                                                                                                                                                                                                                                              | false    |
| **k8sConstraint**                                  | string | k8sConstraint describes compatible Kubernetes versions of the cluster in SemVer format.                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **[kustomize](#servicetemplatespeckustomize)**     | object | kustomize contains the Kustomize configuration for the template. *Validations*:- has(self.localSourceRef) ? !has(self.remoteSourceSpec): true: LocalSource and RemoteSource are mutually exclusive. - has(self.remoteSourceSpec) ? !has(self.localSourceRef): true: LocalSource and RemoteSource are mutually exclusive. - has(self.localSourceRef)                                                                                                                                                                                |          |
| **[resources](#servicetemplatespecresources)**     | object | resources contains the resource configuration for the template. *Validations*:- has(self.localSourceRef) ? !has(self.remoteSourceSpec): true: LocalSource and RemoteSource are mutually exclusive. - has(self.remoteSourceSpec) ? !has(self.localSourceRef): true: LocalSource and RemoteSource are mutually exclusive. - has(self.localSourceRef)                                                                                                                                                                                 |          |
| **version**                                        | string | version is the semantic version of the application backed by template.                                                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |

### ServiceTemplate.spec.helm

[↩ Parent](#servicetemplatespec)

helm contains the Helm chart information for the template.

| Name                                                   | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| ------------------------------------------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[chartRef](#servicetemplatespechelmchartref)**       | object | chartRef is a reference to a source controller resource containing the Helm chart representing the template.                                                                                                                                                                                                                                                                                                                                                                                                                             | false    |
| **[chartSource](#servicetemplatespechelmchartsource)** | object | chartSource is a source of a Helm chart representing the template. *Validations*:- has(self.localSourceRef) ? (self.localSourceRef.kind != 'Secret' && self.localSourceRef.kind != 'ConfigMap'): true: Secret and ConfigMap are not supported as Helm chart sources - has(self.localSourceRef) ? !has(self.remoteSourceSpec): true: LocalSource and RemoteSource are mutually exclusive. - has(self.remoteSourceSpec) ? !has(self.localSourceRef): true: LocalSource and RemoteSource are mutually exclusive. - has(self.localSourceRef) |          |
| **[chartSpec](#servicetemplatespechelmchartspec)**     | object | chartSpec defines the desired state of the HelmChart to be created by the controller *Validations*:- !has(self.verify)                                                                                                                                                                                                                                                                                                                                                                                                                   |          |

### ServiceTemplate.spec.helm.chartRef

[↩ Parent](#servicetemplatespechelm)

chartRef is a reference to a source controller resource containing the Helm chart representing the template.

| Name           | Type   | Description                                                                                                         | Required |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent. *Enum*: OCIRepository, HelmChart, ExternalArtifact                                            | true     |
| **name**       | string | Name of the referent.                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                         | false    |
| **namespace**  | string | Namespace of the referent, defaults to the namespace of the Kubernetes resource object that contains the reference. | false    |

### ServiceTemplate.spec.helm.chartSource

[↩ Parent](#servicetemplatespechelm)

chartSource is a source of a Helm chart representing the template.

| Name                                                                        | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                        | Required |
| --------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deploymentType**                                                          | enum   | deploymentType is the type of the deployment. This field is ignored, when ResourceSpec is used as part of Helm chart configuration. *Enum*: Local, Remote *Default*: Remote                                                                                                                                                                                                                                                        | false    |
| **[localSourceRef](#servicetemplatespechelmchartsourcelocalsourceref)**     | object | localSourceRef is the local source of the kustomize manifest.                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **path**                                                                    | string | path to the directory containing the resource manifest.                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **[remoteSourceSpec](#servicetemplatespechelmchartsourceremotesourcespec)** | object | remoteSourceSpec is the remote source of the kustomize manifest. *Validations*:- has(self.git) ? (!has(self.bucket) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.bucket) ? (!has(self.git) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.oci) ? (!has(self.git) && !has(self.bucket)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.git) |          |

### ServiceTemplate.spec.helm.chartSource.localSourceRef

[↩ Parent](#servicetemplatespechelmchartsource)

localSourceRef is the local source of the kustomize manifest.

| Name          | Type   | Description                                                                                                                                                                                                                                                                                                                                                           | Required |
| ------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**      | enum   | kind is the kind of the local source. *Enum*: ConfigMap, Secret, GitRepository, Bucket, OCIRepository                                                                                                                                                                                                                                                                 | true     |
| **name**      | string | name is the name of the local source.                                                                                                                                                                                                                                                                                                                                 | true     |
| **namespace** | string | namespace is the namespace of the local source. Cross-namespace references are only allowed when the Kind is one of [github.com/fluxcd/source-controller/api/v1.GitRepository], [github.com/fluxcd/source-controller/api/v1.Bucket] or [github.com/fluxcd/source-controller/api/v1.OCIRepository]. If the Kind is ConfigMap or Secret, the namespace will be ignored. | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec

[↩ Parent](#servicetemplatespechelmchartsource)

remoteSourceSpec is the remote source of the kustomize manifest.

| Name                                                                    | Type   | Description                                                                                   | Required |
| ----------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------- | -------- |
| **[bucket](#servicetemplatespechelmchartsourceremotesourcespecbucket)** | object | bucket is the definition of bucket source. *Validations*:- self.provider == 'aws'             |          |
| **[git](#servicetemplatespechelmchartsourceremotesourcespecgit)**       | object | git is the definition of git repository source. *Validations*:- !has(self.serviceAccountName) |          |
| **[oci](#servicetemplatespechelmchartsourceremotesourcespecoci)**       | object | oci is the definition of OCI repository source.                                               | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.bucket

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespec)

bucket is the definition of bucket source.

| Name                                                                                          | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| --------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **bucketName**                                                                                | string  | BucketName is the name of the object storage bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **endpoint**                                                                                  | string  | Endpoint is the object storage address the BucketName is located at.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **interval**                                                                                  | string  | Interval at which the Bucket Endpoint is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                                                                            | true     |
| **[certSecretRef](#servicetemplatespechelmchartsourceremotesourcespecbucketcertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `generic` provider. | false    |
| **ignore**                                                                                    | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                                                                             | false    |
| **insecure**                                                                                  | boolean | Insecure allows connecting to a non-TLS HTTP Endpoint.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **prefix**                                                                                    | string  | Prefix to use for server-side filtering of files in the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **provider**                                                                                  | enum    | Provider of the object storage bucket. Defaults to 'generic', which expects an S3 (API) compatible object storage. *Enum*: generic, aws, gcp, azure *Default*: generic                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#servicetemplatespechelmchartsourceremotesourcespecbucketproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.                                                                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **region**                                                                                    | string  | Region of the Endpoint where the BucketName is located in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **[secretRef](#servicetemplatespechelmchartsourceremotesourcespecbucketsecretref)**           | object  | SecretRef specifies the Secret containing authentication credentials for the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **serviceAccountName**                                                                        | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the bucket. This field is only supported for the 'gcp' and 'aws' providers. For more information about workload identity: https://fluxcd.io/flux/components/source/buckets/#workload-identity                                                                                                                                                                                                                                                                       | false    |
| **[sts](#servicetemplatespechelmchartsourceremotesourcespecbucketsts)**                       | object  | STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider. This field is only supported for the `aws` and `generic` providers.                                                                                                                                                                                                                                                                                                                                    | false    |
| **suspend**                                                                                   | boolean | Suspend tells the controller to suspend the reconciliation of this Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **timeout**                                                                                   | string  | Timeout for fetch operations, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.certSecretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecbucket)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `generic` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.proxySecretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecbucket)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.secretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecbucket)

SecretRef specifies the Secret containing authentication credentials for the Bucket.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecbucket)

STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider.

This field is only supported for the `aws` and `generic` providers.

| Name                                                                                           | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Required |
| ---------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **endpoint**                                                                                   | string | Endpoint is the HTTP/S endpoint of the Security Token Service from where temporary credentials will be fetched.                                                                                                                                                                                                                                                                                                                                                                                                                                             | true     |
| **provider**                                                                                   | enum   | Provider of the Security Token Service. *Enum*: aws, ldap                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | true     |
| **[certSecretRef](#servicetemplatespechelmchartsourceremotesourcespecbucketstscertsecretref)** | object | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `ldap` provider. | false    |
| **[secretRef](#servicetemplatespechelmchartsourceremotesourcespecbucketstssecretref)**         | object | SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.                                                                                                                                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts.certSecretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecbucketsts)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.bucket.sts.secretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecbucketsts)

SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.git

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespec)

git is the definition of git repository source.

| Name                                                                                       | Type     | Description                                                                                                                                                                                                                                                                                                         | Required |
| ------------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                               | string   | Interval at which the GitRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                     | true     |
| **url**                                                                                    | string   | URL specifies the Git repository URL, it can be an HTTP/S or SSH address.                                                                                                                                                                                                                                           | true     |
| **ignore**                                                                                 | string   | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                        | false    |
| **[include](#servicetemplatespechelmchartsourceremotesourcespecgitincludeindex)**          | []object | Include specifies a list of GitRepository resources which Artifacts should be included in the Artifact produced for this GitRepository.                                                                                                                                                                             | false    |
| **provider**                                                                               | enum     | Provider used for authentication, can be 'aws', 'azure', 'github', 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, github                                                                                                                                                        | false    |
| **[proxySecretRef](#servicetemplatespechelmchartsourceremotesourcespecgitproxysecretref)** | object   | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.                                                                                                                                                                                              | false    |
| **recurseSubmodules**                                                                      | boolean  | RecurseSubmodules enables the initialization of all submodules within the GitRepository as cloned from the URL, using their default settings.                                                                                                                                                                       | false    |
| **[ref](#servicetemplatespechelmchartsourceremotesourcespecgitref)**                       | object   | Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.                                                                                                                                                                                                          | false    |
| **[secretRef](#servicetemplatespechelmchartsourceremotesourcespecgitsecretref)**           | object   | SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields. | false    |
| **serviceAccountName**                                                                     | string   | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate to the GitRepository. This field is only supported for 'azure' and 'aws' providers.                                                                                                                                            | false    |
| **sparseCheckout**                                                                         | []string | SparseCheckout specifies a list of directories to checkout when cloning the repository. If specified, only these directories are included in the Artifact produced for this GitRepository.                                                                                                                          | false    |
| **suspend**                                                                                | boolean  | Suspend tells the controller to suspend the reconciliation of this GitRepository.                                                                                                                                                                                                                                   | false    |
| **timeout**                                                                                | string   | Timeout for Git operations like cloning, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                            | false    |
| **[verify](#servicetemplatespechelmchartsourceremotesourcespecgitverify)**                 | object   | Verification specifies the configuration to verify the Git commit signature(s).                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.git.include[index]

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecgit)

GitRepositoryInclude specifies a local reference to a GitRepository which Artifact (sub-)contents must be included, and where they should be placed.

| Name                                                                                           | Type   | Description                                                                                  | Required |
| ---------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------- | -------- |
| **[repository](#servicetemplatespechelmchartsourceremotesourcespecgitincludeindexrepository)** | object | GitRepositoryRef specifies the GitRepository which Artifact contents must be included.       | true     |
| **fromPath**                                                                                   | string | FromPath specifies the path to copy contents from, defaults to the root of the Artifact.     | false    |
| **toPath**                                                                                     | string | ToPath specifies the path to copy contents to, defaults to the name of the GitRepositoryRef. | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.git.include[index].repository

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecgitincludeindex)

GitRepositoryRef specifies the GitRepository which Artifact contents must be included.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.git.proxySecretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecgit)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.git.ref

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecgit)

Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.

| Name       | Type   | Description                                                                                                                                                                                                                                                                         | Required |
| ---------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **branch** | string | Branch to check out, defaults to 'master' if no other field is defined.                                                                                                                                                                                                             | false    |
| **commit** | string | Commit SHA to check out, takes precedence over all reference fields. This can be combined with Branch to shallow clone the branch, in which the commit is expected to exist.                                                                                                        | false    |
| **name**   | string | Name of the reference to check out; takes precedence over Branch, Tag and SemVer. It must be a valid Git reference: https://git-scm.com/docs/git-check-ref-format#\_description Examples: "refs/heads/main", "refs/tags/v0.1.0", "refs/pull/420/head", "refs/merge-requests/1/head" | false    |
| **semver** | string | SemVer tag expression to check out, takes precedence over Tag.                                                                                                                                                                                                                      | false    |
| **tag**    | string | Tag to check out, takes precedence over Branch.                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.git.secretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecgit)

SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.git.verify

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecgit)

Verification specifies the configuration to verify the Git commit signature(s).

| Name                                                                                   | Type   | Description                                                                                                                                                                                                                                                                                                    | Required |
| -------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[secretRef](#servicetemplatespechelmchartsourceremotesourcespecgitverifysecretref)** | object | SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.                                                                                       | true     |
| **mode**                                                                               | enum   | Mode specifies which Git object(s) should be verified. The variants "head" and "HEAD" both imply the same thing, i.e. verify the commit that the HEAD of the Git repository points to. The variant "head" solely exists to ensure backwards compatibility. *Enum*: head, HEAD, Tag, TagAndHEAD *Default*: HEAD | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.git.verify.secretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecgitverify)

SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespec)

oci is the definition of OCI repository source.

| Name                                                                                       | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                               | string  | Interval at which the OCIRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                   | true     |
| **url**                                                                                    | string  | URL is a reference to an OCI artifact repository hosted on a remote container registry.                                                                                                                                                                                                                                                                                                                                                                                                           | true     |
| **[certSecretRef](#servicetemplatespechelmchartsourceremotesourcespecocicertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. | false    |
| **ignore**                                                                                 | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                      | false    |
| **insecure**                                                                               | boolean | Insecure allows connecting to a non-TLS HTTP container registry.                                                                                                                                                                                                                                                                                                                                                                                                                                  | false    |
| **[layerSelector](#servicetemplatespechelmchartsourceremotesourcespecocilayerselector)**   | object  | LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.                                                                                                                                                                                                                                                                                                                                             | false    |
| **provider**                                                                               | enum    | The provider used for authentication, can be 'aws', 'azure', 'gcp' or 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, gcp *Default*: generic                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#servicetemplatespechelmchartsourceremotesourcespecociproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[ref](#servicetemplatespechelmchartsourceremotesourcespecociref)**                       | object  | The OCI reference to pull and monitor for changes, defaults to the latest tag.                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[secretRef](#servicetemplatespechelmchartsourceremotesourcespecocisecretref)**           | object  | SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.                                                                                                                                                                                                                                                                                                                                | false    |
| **serviceAccountName**                                                                     | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the image pull if the service account has attached pull secrets. For more information: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/#add-imagepullsecrets-to-a-service-account                                                                                                                                                                                         | false    |
| **suspend**                                                                                | boolean | This flag tells the controller to suspend the reconciliation of this source.                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **timeout**                                                                                | string  | The timeout for remote OCI Repository operations like pulling, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[verify](#servicetemplatespechelmchartsourceremotesourcespecociverify)**                 | object  | Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.                                                                                                                                                                                                                                                                                                                      | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.certSecretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecoci)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.layerSelector

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecoci)

LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.

| Name          | Type   | Description                                                                                                                                                                                                                                                 | Required |
| ------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **mediaType** | string | MediaType specifies the OCI media type of the layer which should be extracted from the OCI Artifact. The first layer matching this type is selected.                                                                                                        | false    |
| **operation** | enum   | Operation specifies how the selected layer should be processed. By default, the layer compressed content is extracted to storage. When the operation is set to 'copy', the layer compressed content is persisted to storage as it is. *Enum*: extract, copy | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.proxySecretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecoci)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.ref

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecoci)

The OCI reference to pull and monitor for changes, defaults to the latest tag.

| Name             | Type   | Description                                                                                                    | Required |
| ---------------- | ------ | -------------------------------------------------------------------------------------------------------------- | -------- |
| **digest**       | string | Digest is the image digest to pull, takes precedence over SemVer. The value should be in the format 'sha256:'. | false    |
| **semver**       | string | SemVer is the range of tags to pull selecting the latest within the range, takes precedence over Tag.          | false    |
| **semverFilter** | string | SemverFilter is a regex pattern to filter the tags within the SemVer range.                                    | false    |
| **tag**          | string | Tag is the image tag to pull, defaults to latest.                                                              | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.secretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecoci)

SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecoci)

Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.

| Name                                                                                                         | Type     | Description                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**                                                                                                 | enum     | Provider specifies the technology used to sign the OCI Artifact. *Enum*: cosign, notation *Default*: cosign                                                                                                                                                                       | true     |
| **[matchOIDCIdentity](#servicetemplatespechelmchartsourceremotesourcespecociverifymatchoidcidentityindex)**  | []object | MatchOIDCIdentity specifies the identity matching criteria to use while verifying an OCI artifact which was signed using Cosign keyless signing. The artifact's identity is deemed to be verified if any of the specified matchers match against the identity.                    | false    |
| **[secretRef](#servicetemplatespechelmchartsourceremotesourcespecociverifysecretref)**                       | object   | SecretRef specifies the Kubernetes Secret containing the trusted public keys.                                                                                                                                                                                                     | false    |
| **[trustedRootSecretRef](#servicetemplatespechelmchartsourceremotesourcespecociverifytrustedrootsecretref)** | object   | TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json". | false    |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.matchOIDCIdentity[index]

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecociverify)

OIDCIdentityMatch specifies options for verifying the certificate identity, i.e. the issuer and the subject of the certificate.

| Name        | Type   | Description                                                                                                                                                       | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **issuer**  | string | Issuer specifies the regex pattern to match against to verify the OIDC issuer in the Fulcio certificate. The pattern must be a valid Go regular expression.       | true     |
| **subject** | string | Subject specifies the regex pattern to match against to verify the identity subject in the Fulcio certificate. The pattern must be a valid Go regular expression. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.secretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecociverify)

SecretRef specifies the Kubernetes Secret containing the trusted public keys.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSource.remoteSourceSpec.oci.verify.trustedRootSecretRef

[↩ Parent](#servicetemplatespechelmchartsourceremotesourcespecociverify)

TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json".

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helm.chartSpec

[↩ Parent](#servicetemplatespechelm)

chartSpec defines the desired state of the HelmChart to be created by the controller

| Name                                                        | Type     | Description                                                                                                                                                                                                                                                                                                                                                  | Required |
| ----------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **chart**                                                   | string   | Chart is the name or path the Helm chart is available at in the SourceRef.                                                                                                                                                                                                                                                                                   | true     |
| **interval**                                                | string   | Interval at which the HelmChart SourceRef is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                            | true     |
| **[sourceRef](#servicetemplatespechelmchartspecsourceref)** | object   | SourceRef is the reference to the Source the chart is available at.                                                                                                                                                                                                                                                                                          | true     |
| **ignoreMissingValuesFiles**                                | boolean  | IgnoreMissingValuesFiles controls whether to silently ignore missing values files rather than failing.                                                                                                                                                                                                                                                       | false    |
| **reconcileStrategy**                                       | enum     | ReconcileStrategy determines what enables the creation of a new artifact. Valid values are ('ChartVersion', 'Revision'). See the documentation of the values for an explanation on their behavior. Defaults to ChartVersion when omitted. *Enum*: ChartVersion, Revision *Default*: ChartVersion                                                             | false    |
| **suspend**                                                 | boolean  | Suspend tells the controller to suspend the reconciliation of this source.                                                                                                                                                                                                                                                                                   | false    |
| **valuesFiles**                                             | []string | ValuesFiles is an alternative list of values files to use as the chart values (values.yaml is not included by default), expected to be a relative path in the SourceRef. Values files are merged in the order of this list with the last file overriding the first. Ignored when omitted.                                                                    | false    |
| **[verify](#servicetemplatespechelmchartspecverify)**       | object   | Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic. This field is only supported when using HelmRepository source with spec.type 'oci'. Chart dependencies, which are not bundled in the umbrella chart artifact, are not verified. | false    |
| **version**                                                 | string   | Version is the chart version semver expression, ignored for charts from GitRepository and Bucket sources. Defaults to latest when omitted. *Default*: \*                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.helm.chartSpec.sourceRef

[↩ Parent](#servicetemplatespechelmchartspec)

SourceRef is the reference to the Source the chart is available at.

| Name           | Type   | Description                                                                                                                         | Required |
| -------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent, valid values are ('HelmRepository', 'GitRepository', 'Bucket'). *Enum*: HelmRepository, GitRepository, Bucket | true     |
| **name**       | string | Name of the referent.                                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                                         | false    |

### ServiceTemplate.spec.helm.chartSpec.verify

[↩ Parent](#servicetemplatespechelmchartspec)

Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic. This field is only supported when using HelmRepository source with spec.type 'oci'. Chart dependencies, which are not bundled in the umbrella chart artifact, are not verified.

| Name                                                                                   | Type     | Description                                                                                                                                                                                                                                                    | Required |
| -------------------------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**                                                                           | enum     | Provider specifies the technology used to sign the OCI Artifact. *Enum*: cosign, notation *Default*: cosign                                                                                                                                                    | true     |
| **[matchOIDCIdentity](#servicetemplatespechelmchartspecverifymatchoidcidentityindex)** | []object | MatchOIDCIdentity specifies the identity matching criteria to use while verifying an OCI artifact which was signed using Cosign keyless signing. The artifact's identity is deemed to be verified if any of the specified matchers match against the identity. | false    |
| **[secretRef](#servicetemplatespechelmchartspecverifysecretref)**                      | object   | SecretRef specifies the Kubernetes Secret containing the trusted public keys.                                                                                                                                                                                  | false    |

### ServiceTemplate.spec.helm.chartSpec.verify.matchOIDCIdentity[index]

[↩ Parent](#servicetemplatespechelmchartspecverify)

OIDCIdentityMatch specifies options for verifying the certificate identity, i.e. the issuer and the subject of the certificate.

| Name        | Type   | Description                                                                                                                                                       | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **issuer**  | string | Issuer specifies the regex pattern to match against to verify the OIDC issuer in the Fulcio certificate. The pattern must be a valid Go regular expression.       | true     |
| **subject** | string | Subject specifies the regex pattern to match against to verify the identity subject in the Fulcio certificate. The pattern must be a valid Go regular expression. | true     |

### ServiceTemplate.spec.helm.chartSpec.verify.secretRef

[↩ Parent](#servicetemplatespechelmchartspecverify)

SecretRef specifies the Kubernetes Secret containing the trusted public keys.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.helmOptions

[↩ Parent](#servicetemplatespec)

helmOptions are the global options to use when installing or updating the helm chart.

| Name                                                                    | Type              | Description                                                                                                                                                                                                                 | Required |
| ----------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **atomic**                                                              | boolean           | atomic deletes the installation or upgrade on failure when set. The --wait flag will be set automatically if --atomic is used                                                                                               | false    |
| **createNamespace**                                                     | boolean           | createNamespace controls whether to create the release namespace Deprecated: use .installOptions.createNamespace instead.                                                                                                   | false    |
| **dependencyUpdate**                                                    | boolean           | dependencyUpdate updates dependencies if they are missing before installing the chart                                                                                                                                       | false    |
| **description**                                                         | string            | description is the description of a Helm operation                                                                                                                                                                          | false    |
| **disableHooks**                                                        | boolean           | disableHooks prevents hooks from running during install, upgrade, or uninstall                                                                                                                                              | false    |
| **disableOpenAPIValidation**                                            | boolean           | disableOpenAPIValidation skips validation of rendered templates against the Kubernetes OpenAPI schema                                                                                                                       | false    |
| **enableClientCache**                                                   | boolean           | enableClientCache is a flag to enable Helm client cache. If it is not specified, it will be set to false.                                                                                                                   | false    |
| **[installOptions](#servicetemplatespechelmoptionsinstalloptions)**     | object            | installOptions are options specific to helm install                                                                                                                                                                         | false    |
| **labels**                                                              | map[string]string | labels that would be added to release metadata.                                                                                                                                                                             | false    |
| **replace**                                                             | boolean           | replace controls whether an existing release name can be reused Deprecated: use .installOptions.replace instead.                                                                                                            | false    |
| **skipCRDs**                                                            | boolean           | skipCRDs controls whether CRDs should be installed during install/upgrade operation. By default, CRDs are installed if not already present.                                                                                 | false    |
| **skipSchemaValidation**                                                | boolean           | skipSchemaValidation determines if JSON schema validation is disabled.                                                                                                                                                      | false    |
| **timeout**                                                             | string            | timeout is the time to wait for an individual Kubernetes operation such as a hook Job                                                                                                                                       | false    |
| **[uninstallOptions](#servicetemplatespechelmoptionsuninstalloptions)** | object            | uninstallOptions are options specific to helm uninstall                                                                                                                                                                     | false    |
| **[upgradeOptions](#servicetemplatespechelmoptionsupgradeoptions)**     | object            | upgradeOptions are options specific to helm upgrade                                                                                                                                                                         | false    |
| **wait**                                                                | boolean           | wait blocks until all Pods, PVCs, Services, and the minimum number of Pods of a Deployment, StatefulSet, or ReplicaSet are in a ready state before marking the release as successful. It will wait for as long as --timeout | false    |
| **waitForJobs**                                                         | boolean           | waitForJobs blocks until all Jobs complete before marking the release as successful when --wait is enabled. It will wait for as long as --timeout                                                                           | false    |

### ServiceTemplate.spec.helmOptions.installOptions

[↩ Parent](#servicetemplatespechelmoptions)

installOptions are options specific to helm install

| Name                                | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Required |
| ----------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **createNamespace**                 | boolean | Create the release namespace if not present. Defaults to true *Default*: true                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **disableHooks**                    | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on install Default to false *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **recoverAfterConsecutiveFailures** | integer | RecoverAfterConsecutiveFailures is the number of consecutive install failures for this chart after which Sveltos uninstalls any existing release under this name before retrying, to clear potentially stale Helm release history that would otherwise keep blocking every subsequent install attempt. This only ever runs when there is no currently deployed release to protect: a release that is deployed, or mid-upgrade, or failed while already existing, is always retried through helm upgrade instead, never through this. It only applies to a release that was never successfully installed, or was already cleanly uninstalled. Default to 5 *Default*: 5 | false    |
| **replace**                         | boolean | Replaces if set indicates to replace an older release with this one *Default*: true                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **takeOwnership**                   | boolean | if set, install will ignore the check for helm annotations and take ownership of the existing resources *Default*: false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |

### ServiceTemplate.spec.helmOptions.uninstallOptions

[↩ Parent](#servicetemplatespechelmoptions)

uninstallOptions are options specific to helm uninstall

| Name                    | Type    | Description                                                                                                                                                                                                                 | Required |
| ----------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deletionPropagation** | enum    | DeletionPropagation *Enum*: orphan, foreground, background                                                                                                                                                                  | false    |
| **disableHooks**        | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on uninstall Default to false *Default*: false                      | false    |
| **keepHistory**         | boolean | When uninstall a chart with this flag, Helm removes the resources associated with the chart, but it keeps the release information. This allows to see details about the uninstalled release using the helm history command. | false    |

### ServiceTemplate.spec.helmOptions.upgradeOptions

[↩ Parent](#servicetemplatespechelmoptions)

upgradeOptions are options specific to helm upgrade

| Name                     | Type    | Description                                                                                                                                                                                                                                                                                                                                 | Required |
| ------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **cleanupOnFail**        | boolean | CleanupOnFail will, if true, cause the upgrade to delete newly-created resources on a failed update. *Default*: false                                                                                                                                                                                                                       | false    |
| **disableHooks**         | boolean | prevent hooks from running during install. If set to true, overrides DisableHooks in HelmOptions. Use this one when you want to selective disable hooks on upgrade Default to false *Default*: false                                                                                                                                        | false    |
| **force**                | boolean | Force will, if set to `true`, ignore certain warnings and perform the upgrade anyway. This should be used with caution. *Default*: false                                                                                                                                                                                                    | false    |
| **maxHistory**           | integer | MaxHistory limits the maximum number of revisions saved per release Default to 2 *Default*: 2                                                                                                                                                                                                                                               | false    |
| **recreate**             | boolean | Recreate will (if true) recreate pods after a rollback. Deprecated: This field is no longer supported *Default*: false                                                                                                                                                                                                                      | false    |
| **resetThenReuseValues** | boolean | ResetThenReuseValues will reset the values to the chart's built-ins then merge with user's last supplied values. *Default*: false                                                                                                                                                                                                           | false    |
| **resetValues**          | boolean | ResetValues will reset the values to the chart's built-ins rather than merging with existing. *Default*: false                                                                                                                                                                                                                              | false    |
| **reuseValues**          | boolean | ReuseValues copies values from the current release to a new release if the new release does not have any values. If the request already has values, or if there are no values in the current release, this does nothing. This is skipped if the ResetValues flag is set, in which case the request values are not altered. *Default*: false | false    |
| **subNotes**             | boolean | SubNotes determines whether sub-notes are rendered in the chart. *Default*: false                                                                                                                                                                                                                                                           | false    |
| **takeOwnership**        | boolean | if set, upgrade will ignore the check for helm annotations and take ownership of the existing resources *Default*: false                                                                                                                                                                                                                    | false    |
| **upgradeCRDs**          | boolean | UpgradeCRDs upgrade CRDs from the Helm Chart's crds directory By default, CRDs are not applied during Helm upgrade action by Helm https://helm.sh/docs/chart_best_practices/custom_resource_definitions/ *Default*: false                                                                                                                   | false    |

### ServiceTemplate.spec.kustomize

[↩ Parent](#servicetemplatespec)

kustomize contains the Kustomize configuration for the template.

| Name                                                                  | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                        | Required |
| --------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deploymentType**                                                    | enum   | deploymentType is the type of the deployment. This field is ignored, when ResourceSpec is used as part of Helm chart configuration. *Enum*: Local, Remote *Default*: Remote                                                                                                                                                                                                                                                        | false    |
| **[localSourceRef](#servicetemplatespeckustomizelocalsourceref)**     | object | localSourceRef is the local source of the kustomize manifest.                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **path**                                                              | string | path to the directory containing the resource manifest.                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **[remoteSourceSpec](#servicetemplatespeckustomizeremotesourcespec)** | object | remoteSourceSpec is the remote source of the kustomize manifest. *Validations*:- has(self.git) ? (!has(self.bucket) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.bucket) ? (!has(self.git) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.oci) ? (!has(self.git) && !has(self.bucket)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.git) |          |

### ServiceTemplate.spec.kustomize.localSourceRef

[↩ Parent](#servicetemplatespeckustomize)

localSourceRef is the local source of the kustomize manifest.

| Name          | Type   | Description                                                                                                                                                                                                                                                                                                                                                           | Required |
| ------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**      | enum   | kind is the kind of the local source. *Enum*: ConfigMap, Secret, GitRepository, Bucket, OCIRepository                                                                                                                                                                                                                                                                 | true     |
| **name**      | string | name is the name of the local source.                                                                                                                                                                                                                                                                                                                                 | true     |
| **namespace** | string | namespace is the namespace of the local source. Cross-namespace references are only allowed when the Kind is one of [github.com/fluxcd/source-controller/api/v1.GitRepository], [github.com/fluxcd/source-controller/api/v1.Bucket] or [github.com/fluxcd/source-controller/api/v1.OCIRepository]. If the Kind is ConfigMap or Secret, the namespace will be ignored. | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec

[↩ Parent](#servicetemplatespeckustomize)

remoteSourceSpec is the remote source of the kustomize manifest.

| Name                                                              | Type   | Description                                                                                   | Required |
| ----------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------- | -------- |
| **[bucket](#servicetemplatespeckustomizeremotesourcespecbucket)** | object | bucket is the definition of bucket source. *Validations*:- self.provider == 'aws'             |          |
| **[git](#servicetemplatespeckustomizeremotesourcespecgit)**       | object | git is the definition of git repository source. *Validations*:- !has(self.serviceAccountName) |          |
| **[oci](#servicetemplatespeckustomizeremotesourcespecoci)**       | object | oci is the definition of OCI repository source.                                               | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.bucket

[↩ Parent](#servicetemplatespeckustomizeremotesourcespec)

bucket is the definition of bucket source.

| Name                                                                                    | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| --------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **bucketName**                                                                          | string  | BucketName is the name of the object storage bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **endpoint**                                                                            | string  | Endpoint is the object storage address the BucketName is located at.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **interval**                                                                            | string  | Interval at which the Bucket Endpoint is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                                                                            | true     |
| **[certSecretRef](#servicetemplatespeckustomizeremotesourcespecbucketcertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `generic` provider. | false    |
| **ignore**                                                                              | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                                                                             | false    |
| **insecure**                                                                            | boolean | Insecure allows connecting to a non-TLS HTTP Endpoint.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **prefix**                                                                              | string  | Prefix to use for server-side filtering of files in the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **provider**                                                                            | enum    | Provider of the object storage bucket. Defaults to 'generic', which expects an S3 (API) compatible object storage. *Enum*: generic, aws, gcp, azure *Default*: generic                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#servicetemplatespeckustomizeremotesourcespecbucketproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.                                                                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **region**                                                                              | string  | Region of the Endpoint where the BucketName is located in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **[secretRef](#servicetemplatespeckustomizeremotesourcespecbucketsecretref)**           | object  | SecretRef specifies the Secret containing authentication credentials for the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **serviceAccountName**                                                                  | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the bucket. This field is only supported for the 'gcp' and 'aws' providers. For more information about workload identity: https://fluxcd.io/flux/components/source/buckets/#workload-identity                                                                                                                                                                                                                                                                       | false    |
| **[sts](#servicetemplatespeckustomizeremotesourcespecbucketsts)**                       | object  | STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider. This field is only supported for the `aws` and `generic` providers.                                                                                                                                                                                                                                                                                                                                    | false    |
| **suspend**                                                                             | boolean | Suspend tells the controller to suspend the reconciliation of this Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **timeout**                                                                             | string  | Timeout for fetch operations, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.bucket.certSecretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecbucket)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `generic` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.bucket.proxySecretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecbucket)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.bucket.secretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecbucket)

SecretRef specifies the Secret containing authentication credentials for the Bucket.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.bucket.sts

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecbucket)

STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider.

This field is only supported for the `aws` and `generic` providers.

| Name                                                                                     | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Required |
| ---------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **endpoint**                                                                             | string | Endpoint is the HTTP/S endpoint of the Security Token Service from where temporary credentials will be fetched.                                                                                                                                                                                                                                                                                                                                                                                                                                             | true     |
| **provider**                                                                             | enum   | Provider of the Security Token Service. *Enum*: aws, ldap                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | true     |
| **[certSecretRef](#servicetemplatespeckustomizeremotesourcespecbucketstscertsecretref)** | object | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `ldap` provider. | false    |
| **[secretRef](#servicetemplatespeckustomizeremotesourcespecbucketstssecretref)**         | object | SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.                                                                                                                                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.bucket.sts.certSecretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecbucketsts)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.bucket.sts.secretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecbucketsts)

SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.git

[↩ Parent](#servicetemplatespeckustomizeremotesourcespec)

git is the definition of git repository source.

| Name                                                                                 | Type     | Description                                                                                                                                                                                                                                                                                                         | Required |
| ------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                         | string   | Interval at which the GitRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                     | true     |
| **url**                                                                              | string   | URL specifies the Git repository URL, it can be an HTTP/S or SSH address.                                                                                                                                                                                                                                           | true     |
| **ignore**                                                                           | string   | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                        | false    |
| **[include](#servicetemplatespeckustomizeremotesourcespecgitincludeindex)**          | []object | Include specifies a list of GitRepository resources which Artifacts should be included in the Artifact produced for this GitRepository.                                                                                                                                                                             | false    |
| **provider**                                                                         | enum     | Provider used for authentication, can be 'aws', 'azure', 'github', 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, github                                                                                                                                                        | false    |
| **[proxySecretRef](#servicetemplatespeckustomizeremotesourcespecgitproxysecretref)** | object   | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.                                                                                                                                                                                              | false    |
| **recurseSubmodules**                                                                | boolean  | RecurseSubmodules enables the initialization of all submodules within the GitRepository as cloned from the URL, using their default settings.                                                                                                                                                                       | false    |
| **[ref](#servicetemplatespeckustomizeremotesourcespecgitref)**                       | object   | Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.                                                                                                                                                                                                          | false    |
| **[secretRef](#servicetemplatespeckustomizeremotesourcespecgitsecretref)**           | object   | SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields. | false    |
| **serviceAccountName**                                                               | string   | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate to the GitRepository. This field is only supported for 'azure' and 'aws' providers.                                                                                                                                            | false    |
| **sparseCheckout**                                                                   | []string | SparseCheckout specifies a list of directories to checkout when cloning the repository. If specified, only these directories are included in the Artifact produced for this GitRepository.                                                                                                                          | false    |
| **suspend**                                                                          | boolean  | Suspend tells the controller to suspend the reconciliation of this GitRepository.                                                                                                                                                                                                                                   | false    |
| **timeout**                                                                          | string   | Timeout for Git operations like cloning, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                            | false    |
| **[verify](#servicetemplatespeckustomizeremotesourcespecgitverify)**                 | object   | Verification specifies the configuration to verify the Git commit signature(s).                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.git.include[index]

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecgit)

GitRepositoryInclude specifies a local reference to a GitRepository which Artifact (sub-)contents must be included, and where they should be placed.

| Name                                                                                     | Type   | Description                                                                                  | Required |
| ---------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------- | -------- |
| **[repository](#servicetemplatespeckustomizeremotesourcespecgitincludeindexrepository)** | object | GitRepositoryRef specifies the GitRepository which Artifact contents must be included.       | true     |
| **fromPath**                                                                             | string | FromPath specifies the path to copy contents from, defaults to the root of the Artifact.     | false    |
| **toPath**                                                                               | string | ToPath specifies the path to copy contents to, defaults to the name of the GitRepositoryRef. | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.git.include[index].repository

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecgitincludeindex)

GitRepositoryRef specifies the GitRepository which Artifact contents must be included.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.git.proxySecretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecgit)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.git.ref

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecgit)

Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.

| Name       | Type   | Description                                                                                                                                                                                                                                                                         | Required |
| ---------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **branch** | string | Branch to check out, defaults to 'master' if no other field is defined.                                                                                                                                                                                                             | false    |
| **commit** | string | Commit SHA to check out, takes precedence over all reference fields. This can be combined with Branch to shallow clone the branch, in which the commit is expected to exist.                                                                                                        | false    |
| **name**   | string | Name of the reference to check out; takes precedence over Branch, Tag and SemVer. It must be a valid Git reference: https://git-scm.com/docs/git-check-ref-format#\_description Examples: "refs/heads/main", "refs/tags/v0.1.0", "refs/pull/420/head", "refs/merge-requests/1/head" | false    |
| **semver** | string | SemVer tag expression to check out, takes precedence over Tag.                                                                                                                                                                                                                      | false    |
| **tag**    | string | Tag to check out, takes precedence over Branch.                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.git.secretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecgit)

SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.git.verify

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecgit)

Verification specifies the configuration to verify the Git commit signature(s).

| Name                                                                             | Type   | Description                                                                                                                                                                                                                                                                                                    | Required |
| -------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[secretRef](#servicetemplatespeckustomizeremotesourcespecgitverifysecretref)** | object | SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.                                                                                       | true     |
| **mode**                                                                         | enum   | Mode specifies which Git object(s) should be verified. The variants "head" and "HEAD" both imply the same thing, i.e. verify the commit that the HEAD of the Git repository points to. The variant "head" solely exists to ensure backwards compatibility. *Enum*: head, HEAD, Tag, TagAndHEAD *Default*: HEAD | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.git.verify.secretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecgitverify)

SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci

[↩ Parent](#servicetemplatespeckustomizeremotesourcespec)

oci is the definition of OCI repository source.

| Name                                                                                 | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                         | string  | Interval at which the OCIRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                   | true     |
| **url**                                                                              | string  | URL is a reference to an OCI artifact repository hosted on a remote container registry.                                                                                                                                                                                                                                                                                                                                                                                                           | true     |
| **[certSecretRef](#servicetemplatespeckustomizeremotesourcespecocicertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. | false    |
| **ignore**                                                                           | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                      | false    |
| **insecure**                                                                         | boolean | Insecure allows connecting to a non-TLS HTTP container registry.                                                                                                                                                                                                                                                                                                                                                                                                                                  | false    |
| **[layerSelector](#servicetemplatespeckustomizeremotesourcespecocilayerselector)**   | object  | LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.                                                                                                                                                                                                                                                                                                                                             | false    |
| **provider**                                                                         | enum    | The provider used for authentication, can be 'aws', 'azure', 'gcp' or 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, gcp *Default*: generic                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#servicetemplatespeckustomizeremotesourcespecociproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[ref](#servicetemplatespeckustomizeremotesourcespecociref)**                       | object  | The OCI reference to pull and monitor for changes, defaults to the latest tag.                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[secretRef](#servicetemplatespeckustomizeremotesourcespecocisecretref)**           | object  | SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.                                                                                                                                                                                                                                                                                                                                | false    |
| **serviceAccountName**                                                               | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the image pull if the service account has attached pull secrets. For more information: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/#add-imagepullsecrets-to-a-service-account                                                                                                                                                                                         | false    |
| **suspend**                                                                          | boolean | This flag tells the controller to suspend the reconciliation of this source.                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **timeout**                                                                          | string  | The timeout for remote OCI Repository operations like pulling, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[verify](#servicetemplatespeckustomizeremotesourcespecociverify)**                 | object  | Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.                                                                                                                                                                                                                                                                                                                      | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.certSecretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecoci)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.layerSelector

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecoci)

LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.

| Name          | Type   | Description                                                                                                                                                                                                                                                 | Required |
| ------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **mediaType** | string | MediaType specifies the OCI media type of the layer which should be extracted from the OCI Artifact. The first layer matching this type is selected.                                                                                                        | false    |
| **operation** | enum   | Operation specifies how the selected layer should be processed. By default, the layer compressed content is extracted to storage. When the operation is set to 'copy', the layer compressed content is persisted to storage as it is. *Enum*: extract, copy | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.proxySecretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecoci)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.ref

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecoci)

The OCI reference to pull and monitor for changes, defaults to the latest tag.

| Name             | Type   | Description                                                                                                    | Required |
| ---------------- | ------ | -------------------------------------------------------------------------------------------------------------- | -------- |
| **digest**       | string | Digest is the image digest to pull, takes precedence over SemVer. The value should be in the format 'sha256:'. | false    |
| **semver**       | string | SemVer is the range of tags to pull selecting the latest within the range, takes precedence over Tag.          | false    |
| **semverFilter** | string | SemverFilter is a regex pattern to filter the tags within the SemVer range.                                    | false    |
| **tag**          | string | Tag is the image tag to pull, defaults to latest.                                                              | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.secretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecoci)

SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.verify

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecoci)

Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.

| Name                                                                                                   | Type     | Description                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**                                                                                           | enum     | Provider specifies the technology used to sign the OCI Artifact. *Enum*: cosign, notation *Default*: cosign                                                                                                                                                                       | true     |
| **[matchOIDCIdentity](#servicetemplatespeckustomizeremotesourcespecociverifymatchoidcidentityindex)**  | []object | MatchOIDCIdentity specifies the identity matching criteria to use while verifying an OCI artifact which was signed using Cosign keyless signing. The artifact's identity is deemed to be verified if any of the specified matchers match against the identity.                    | false    |
| **[secretRef](#servicetemplatespeckustomizeremotesourcespecociverifysecretref)**                       | object   | SecretRef specifies the Kubernetes Secret containing the trusted public keys.                                                                                                                                                                                                     | false    |
| **[trustedRootSecretRef](#servicetemplatespeckustomizeremotesourcespecociverifytrustedrootsecretref)** | object   | TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json". | false    |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.verify.matchOIDCIdentity[index]

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecociverify)

OIDCIdentityMatch specifies options for verifying the certificate identity, i.e. the issuer and the subject of the certificate.

| Name        | Type   | Description                                                                                                                                                       | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **issuer**  | string | Issuer specifies the regex pattern to match against to verify the OIDC issuer in the Fulcio certificate. The pattern must be a valid Go regular expression.       | true     |
| **subject** | string | Subject specifies the regex pattern to match against to verify the identity subject in the Fulcio certificate. The pattern must be a valid Go regular expression. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.verify.secretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecociverify)

SecretRef specifies the Kubernetes Secret containing the trusted public keys.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.kustomize.remoteSourceSpec.oci.verify.trustedRootSecretRef

[↩ Parent](#servicetemplatespeckustomizeremotesourcespecociverify)

TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json".

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources

[↩ Parent](#servicetemplatespec)

resources contains the resource configuration for the template.

| Name                                                                  | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                        | Required |
| --------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **deploymentType**                                                    | enum   | deploymentType is the type of the deployment. This field is ignored, when ResourceSpec is used as part of Helm chart configuration. *Enum*: Local, Remote *Default*: Remote                                                                                                                                                                                                                                                        | false    |
| **[localSourceRef](#servicetemplatespecresourceslocalsourceref)**     | object | localSourceRef is the local source of the kustomize manifest.                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **path**                                                              | string | path to the directory containing the resource manifest.                                                                                                                                                                                                                                                                                                                                                                            | false    |
| **[remoteSourceSpec](#servicetemplatespecresourcesremotesourcespec)** | object | remoteSourceSpec is the remote source of the kustomize manifest. *Validations*:- has(self.git) ? (!has(self.bucket) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.bucket) ? (!has(self.git) && !has(self.oci)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.oci) ? (!has(self.git) && !has(self.bucket)) : true: Git, Bucket and OCI are mutually exclusive. - has(self.git) |          |

### ServiceTemplate.spec.resources.localSourceRef

[↩ Parent](#servicetemplatespecresources)

localSourceRef is the local source of the kustomize manifest.

| Name          | Type   | Description                                                                                                                                                                                                                                                                                                                                                           | Required |
| ------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**      | enum   | kind is the kind of the local source. *Enum*: ConfigMap, Secret, GitRepository, Bucket, OCIRepository                                                                                                                                                                                                                                                                 | true     |
| **name**      | string | name is the name of the local source.                                                                                                                                                                                                                                                                                                                                 | true     |
| **namespace** | string | namespace is the namespace of the local source. Cross-namespace references are only allowed when the Kind is one of [github.com/fluxcd/source-controller/api/v1.GitRepository], [github.com/fluxcd/source-controller/api/v1.Bucket] or [github.com/fluxcd/source-controller/api/v1.OCIRepository]. If the Kind is ConfigMap or Secret, the namespace will be ignored. | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec

[↩ Parent](#servicetemplatespecresources)

remoteSourceSpec is the remote source of the kustomize manifest.

| Name                                                              | Type   | Description                                                                                   | Required |
| ----------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------- | -------- |
| **[bucket](#servicetemplatespecresourcesremotesourcespecbucket)** | object | bucket is the definition of bucket source. *Validations*:- self.provider == 'aws'             |          |
| **[git](#servicetemplatespecresourcesremotesourcespecgit)**       | object | git is the definition of git repository source. *Validations*:- !has(self.serviceAccountName) |          |
| **[oci](#servicetemplatespecresourcesremotesourcespecoci)**       | object | oci is the definition of OCI repository source.                                               | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.bucket

[↩ Parent](#servicetemplatespecresourcesremotesourcespec)

bucket is the definition of bucket source.

| Name                                                                                    | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Required |
| --------------------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **bucketName**                                                                          | string  | BucketName is the name of the object storage bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **endpoint**                                                                            | string  | Endpoint is the object storage address the BucketName is located at.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | true     |
| **interval**                                                                            | string  | Interval at which the Bucket Endpoint is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                                                                            | true     |
| **[certSecretRef](#servicetemplatespecresourcesremotesourcespecbucketcertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `generic` provider. | false    |
| **ignore**                                                                              | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                                                                             | false    |
| **insecure**                                                                            | boolean | Insecure allows connecting to a non-TLS HTTP Endpoint.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **prefix**                                                                              | string  | Prefix to use for server-side filtering of files in the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | false    |
| **provider**                                                                            | enum    | Provider of the object storage bucket. Defaults to 'generic', which expects an S3 (API) compatible object storage. *Enum*: generic, aws, gcp, azure *Default*: generic                                                                                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#servicetemplatespecresourcesremotesourcespecbucketproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.                                                                                                                                                                                                                                                                                                                                                                                                                                | false    |
| **region**                                                                              | string  | Region of the Endpoint where the BucketName is located in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **[secretRef](#servicetemplatespecresourcesremotesourcespecbucketsecretref)**           | object  | SecretRef specifies the Secret containing authentication credentials for the Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | false    |
| **serviceAccountName**                                                                  | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the bucket. This field is only supported for the 'gcp' and 'aws' providers. For more information about workload identity: https://fluxcd.io/flux/components/source/buckets/#workload-identity                                                                                                                                                                                                                                                                       | false    |
| **[sts](#servicetemplatespecresourcesremotesourcespecbucketsts)**                       | object  | STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider. This field is only supported for the `aws` and `generic` providers.                                                                                                                                                                                                                                                                                                                                    | false    |
| **suspend**                                                                             | boolean | Suspend tells the controller to suspend the reconciliation of this Bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | false    |
| **timeout**                                                                             | string  | Timeout for fetch operations, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.bucket.certSecretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecbucket)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the bucket. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `generic` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.bucket.proxySecretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecbucket)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Bucket server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.bucket.secretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecbucket)

SecretRef specifies the Secret containing authentication credentials for the Bucket.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.bucket.sts

[↩ Parent](#servicetemplatespecresourcesremotesourcespecbucket)

STS specifies the required configuration to use a Security Token Service for fetching temporary credentials to authenticate in a Bucket provider.

This field is only supported for the `aws` and `generic` providers.

| Name                                                                                     | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Required |
| ---------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **endpoint**                                                                             | string | Endpoint is the HTTP/S endpoint of the Security Token Service from where temporary credentials will be fetched.                                                                                                                                                                                                                                                                                                                                                                                                                                             | true     |
| **provider**                                                                             | enum   | Provider of the Security Token Service. *Enum*: aws, ldap                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | true     |
| **[certSecretRef](#servicetemplatespecresourcesremotesourcespecbucketstscertsecretref)** | object | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. This field is only supported for the `ldap` provider. | false    |
| **[secretRef](#servicetemplatespecresourcesremotesourcespecbucketstssecretref)**         | object | SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.                                                                                                                                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.bucket.sts.certSecretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecbucketsts)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the STS endpoint. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

This field is only supported for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.bucket.sts.secretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecbucketsts)

SecretRef specifies the Secret containing authentication credentials for the STS endpoint. This Secret must contain the fields `username` and `password` and is supported only for the `ldap` provider.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.git

[↩ Parent](#servicetemplatespecresourcesremotesourcespec)

git is the definition of git repository source.

| Name                                                                                 | Type     | Description                                                                                                                                                                                                                                                                                                         | Required |
| ------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                         | string   | Interval at which the GitRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                     | true     |
| **url**                                                                              | string   | URL specifies the Git repository URL, it can be an HTTP/S or SSH address.                                                                                                                                                                                                                                           | true     |
| **ignore**                                                                           | string   | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                        | false    |
| **[include](#servicetemplatespecresourcesremotesourcespecgitincludeindex)**          | []object | Include specifies a list of GitRepository resources which Artifacts should be included in the Artifact produced for this GitRepository.                                                                                                                                                                             | false    |
| **provider**                                                                         | enum     | Provider used for authentication, can be 'aws', 'azure', 'github', 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, github                                                                                                                                                        | false    |
| **[proxySecretRef](#servicetemplatespecresourcesremotesourcespecgitproxysecretref)** | object   | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.                                                                                                                                                                                              | false    |
| **recurseSubmodules**                                                                | boolean  | RecurseSubmodules enables the initialization of all submodules within the GitRepository as cloned from the URL, using their default settings.                                                                                                                                                                       | false    |
| **[ref](#servicetemplatespecresourcesremotesourcespecgitref)**                       | object   | Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.                                                                                                                                                                                                          | false    |
| **[secretRef](#servicetemplatespecresourcesremotesourcespecgitsecretref)**           | object   | SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields. | false    |
| **serviceAccountName**                                                               | string   | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate to the GitRepository. This field is only supported for 'azure' and 'aws' providers.                                                                                                                                            | false    |
| **sparseCheckout**                                                                   | []string | SparseCheckout specifies a list of directories to checkout when cloning the repository. If specified, only these directories are included in the Artifact produced for this GitRepository.                                                                                                                          | false    |
| **suspend**                                                                          | boolean  | Suspend tells the controller to suspend the reconciliation of this GitRepository.                                                                                                                                                                                                                                   | false    |
| **timeout**                                                                          | string   | Timeout for Git operations like cloning, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                            | false    |
| **[verify](#servicetemplatespecresourcesremotesourcespecgitverify)**                 | object   | Verification specifies the configuration to verify the Git commit signature(s).                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.git.include[index]

[↩ Parent](#servicetemplatespecresourcesremotesourcespecgit)

GitRepositoryInclude specifies a local reference to a GitRepository which Artifact (sub-)contents must be included, and where they should be placed.

| Name                                                                                     | Type   | Description                                                                                  | Required |
| ---------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------- | -------- |
| **[repository](#servicetemplatespecresourcesremotesourcespecgitincludeindexrepository)** | object | GitRepositoryRef specifies the GitRepository which Artifact contents must be included.       | true     |
| **fromPath**                                                                             | string | FromPath specifies the path to copy contents from, defaults to the root of the Artifact.     | false    |
| **toPath**                                                                               | string | ToPath specifies the path to copy contents to, defaults to the name of the GitRepositoryRef. | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.git.include[index].repository

[↩ Parent](#servicetemplatespecresourcesremotesourcespecgitincludeindex)

GitRepositoryRef specifies the GitRepository which Artifact contents must be included.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.git.proxySecretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecgit)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the Git server.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.git.ref

[↩ Parent](#servicetemplatespecresourcesremotesourcespecgit)

Reference specifies the Git reference to resolve and monitor for changes, defaults to the 'master' branch.

| Name       | Type   | Description                                                                                                                                                                                                                                                                         | Required |
| ---------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **branch** | string | Branch to check out, defaults to 'master' if no other field is defined.                                                                                                                                                                                                             | false    |
| **commit** | string | Commit SHA to check out, takes precedence over all reference fields. This can be combined with Branch to shallow clone the branch, in which the commit is expected to exist.                                                                                                        | false    |
| **name**   | string | Name of the reference to check out; takes precedence over Branch, Tag and SemVer. It must be a valid Git reference: https://git-scm.com/docs/git-check-ref-format#\_description Examples: "refs/heads/main", "refs/tags/v0.1.0", "refs/pull/420/head", "refs/merge-requests/1/head" | false    |
| **semver** | string | SemVer tag expression to check out, takes precedence over Tag.                                                                                                                                                                                                                      | false    |
| **tag**    | string | Tag to check out, takes precedence over Branch.                                                                                                                                                                                                                                     | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.git.secretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecgit)

SecretRef specifies the Secret containing authentication credentials for the GitRepository. For HTTPS repositories the Secret must contain 'username' and 'password' fields for basic auth or 'bearerToken' field for token auth. For SSH repositories the Secret must contain 'identity' and 'known_hosts' fields.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.git.verify

[↩ Parent](#servicetemplatespecresourcesremotesourcespecgit)

Verification specifies the configuration to verify the Git commit signature(s).

| Name                                                                             | Type   | Description                                                                                                                                                                                                                                                                                                    | Required |
| -------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[secretRef](#servicetemplatespecresourcesremotesourcespecgitverifysecretref)** | object | SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.                                                                                       | true     |
| **mode**                                                                         | enum   | Mode specifies which Git object(s) should be verified. The variants "head" and "HEAD" both imply the same thing, i.e. verify the commit that the HEAD of the Git repository points to. The variant "head" solely exists to ensure backwards compatibility. *Enum*: head, HEAD, Tag, TagAndHEAD *Default*: HEAD | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.git.verify.secretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecgitverify)

SecretRef specifies the Secret containing the public keys of trusted Git authors. PGP public keys must be stored under keys with the .asc suffix, and SSH public keys must be stored under keys with the .sshpub suffix.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci

[↩ Parent](#servicetemplatespecresourcesremotesourcespec)

oci is the definition of OCI repository source.

| Name                                                                                 | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **interval**                                                                         | string  | Interval at which the OCIRepository URL is checked for updates. This interval is approximate and may be subject to jitter to ensure efficient use of resources.                                                                                                                                                                                                                                                                                                                                   | true     |
| **url**                                                                              | string  | URL is a reference to an OCI artifact repository hosted on a remote container registry.                                                                                                                                                                                                                                                                                                                                                                                                           | true     |
| **[certSecretRef](#servicetemplatespecresourcesremotesourcespecocicertsecretref)**   | object  | CertSecretRef can be given the name of a Secret containing either or both of - a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`); - a PEM-encoded CA certificate (`ca.crt`) and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`. | false    |
| **ignore**                                                                           | string  | Ignore overrides the set of excluded patterns in the .sourceignore format (which is the same as .gitignore). If not provided, a default will be used, consult the documentation for your version to find out what those are.                                                                                                                                                                                                                                                                      | false    |
| **insecure**                                                                         | boolean | Insecure allows connecting to a non-TLS HTTP container registry.                                                                                                                                                                                                                                                                                                                                                                                                                                  | false    |
| **[layerSelector](#servicetemplatespecresourcesremotesourcespecocilayerselector)**   | object  | LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.                                                                                                                                                                                                                                                                                                                                             | false    |
| **provider**                                                                         | enum    | The provider used for authentication, can be 'aws', 'azure', 'gcp' or 'generic'. When not specified, defaults to 'generic'. *Enum*: generic, aws, azure, gcp *Default*: generic                                                                                                                                                                                                                                                                                                                   | false    |
| **[proxySecretRef](#servicetemplatespecresourcesremotesourcespecociproxysecretref)** | object  | ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[ref](#servicetemplatespecresourcesremotesourcespecociref)**                       | object  | The OCI reference to pull and monitor for changes, defaults to the latest tag.                                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[secretRef](#servicetemplatespecresourcesremotesourcespecocisecretref)**           | object  | SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.                                                                                                                                                                                                                                                                                                                                | false    |
| **serviceAccountName**                                                               | string  | ServiceAccountName is the name of the Kubernetes ServiceAccount used to authenticate the image pull if the service account has attached pull secrets. For more information: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/#add-imagepullsecrets-to-a-service-account                                                                                                                                                                                         | false    |
| **suspend**                                                                          | boolean | This flag tells the controller to suspend the reconciliation of this source.                                                                                                                                                                                                                                                                                                                                                                                                                      | false    |
| **timeout**                                                                          | string  | The timeout for remote OCI Repository operations like pulling, defaults to 60s. *Default*: 60s                                                                                                                                                                                                                                                                                                                                                                                                    | false    |
| **[verify](#servicetemplatespecresourcesremotesourcespecociverify)**                 | object  | Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.                                                                                                                                                                                                                                                                                                                      | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.certSecretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecoci)

CertSecretRef can be given the name of a Secret containing either or both of

- a PEM-encoded client certificate (`tls.crt`) and private key (`tls.key`);
- a PEM-encoded CA certificate (`ca.crt`)

and whichever are supplied, will be used for connecting to the registry. The client cert and key are useful if you are authenticating with a certificate; the CA cert is useful if you are using a self-signed server certificate. The Secret must be of type `Opaque` or `kubernetes.io/tls`.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.layerSelector

[↩ Parent](#servicetemplatespecresourcesremotesourcespecoci)

LayerSelector specifies which layer should be extracted from the OCI artifact. When not specified, the first layer found in the artifact is selected.

| Name          | Type   | Description                                                                                                                                                                                                                                                 | Required |
| ------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **mediaType** | string | MediaType specifies the OCI media type of the layer which should be extracted from the OCI Artifact. The first layer matching this type is selected.                                                                                                        | false    |
| **operation** | enum   | Operation specifies how the selected layer should be processed. By default, the layer compressed content is extracted to storage. When the operation is set to 'copy', the layer compressed content is persisted to storage as it is. *Enum*: extract, copy | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.proxySecretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecoci)

ProxySecretRef specifies the Secret containing the proxy configuration to use while communicating with the container registry.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.ref

[↩ Parent](#servicetemplatespecresourcesremotesourcespecoci)

The OCI reference to pull and monitor for changes, defaults to the latest tag.

| Name             | Type   | Description                                                                                                    | Required |
| ---------------- | ------ | -------------------------------------------------------------------------------------------------------------- | -------- |
| **digest**       | string | Digest is the image digest to pull, takes precedence over SemVer. The value should be in the format 'sha256:'. | false    |
| **semver**       | string | SemVer is the range of tags to pull selecting the latest within the range, takes precedence over Tag.          | false    |
| **semverFilter** | string | SemverFilter is a regex pattern to filter the tags within the SemVer range.                                    | false    |
| **tag**          | string | Tag is the image tag to pull, defaults to latest.                                                              | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.secretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecoci)

SecretRef contains the secret name containing the registry login credentials to resolve image metadata. The secret must be of type kubernetes.io/dockerconfigjson.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.verify

[↩ Parent](#servicetemplatespecresourcesremotesourcespecoci)

Verify contains the secret name containing the trusted public keys used to verify the signature and specifies which provider to use to check whether OCI image is authentic.

| Name                                                                                                   | Type     | Description                                                                                                                                                                                                                                                                       | Required |
| ------------------------------------------------------------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **provider**                                                                                           | enum     | Provider specifies the technology used to sign the OCI Artifact. *Enum*: cosign, notation *Default*: cosign                                                                                                                                                                       | true     |
| **[matchOIDCIdentity](#servicetemplatespecresourcesremotesourcespecociverifymatchoidcidentityindex)**  | []object | MatchOIDCIdentity specifies the identity matching criteria to use while verifying an OCI artifact which was signed using Cosign keyless signing. The artifact's identity is deemed to be verified if any of the specified matchers match against the identity.                    | false    |
| **[secretRef](#servicetemplatespecresourcesremotesourcespecociverifysecretref)**                       | object   | SecretRef specifies the Kubernetes Secret containing the trusted public keys.                                                                                                                                                                                                     | false    |
| **[trustedRootSecretRef](#servicetemplatespecresourcesremotesourcespecociverifytrustedrootsecretref)** | object   | TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json". | false    |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.verify.matchOIDCIdentity[index]

[↩ Parent](#servicetemplatespecresourcesremotesourcespecociverify)

OIDCIdentityMatch specifies options for verifying the certificate identity, i.e. the issuer and the subject of the certificate.

| Name        | Type   | Description                                                                                                                                                       | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **issuer**  | string | Issuer specifies the regex pattern to match against to verify the OIDC issuer in the Fulcio certificate. The pattern must be a valid Go regular expression.       | true     |
| **subject** | string | Subject specifies the regex pattern to match against to verify the identity subject in the Fulcio certificate. The pattern must be a valid Go regular expression. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.verify.secretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecociverify)

SecretRef specifies the Kubernetes Secret containing the trusted public keys.

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.spec.resources.remoteSourceSpec.oci.verify.trustedRootSecretRef

[↩ Parent](#servicetemplatespecresourcesremotesourcespecociverify)

TrustedRootSecretRef specifies the Kubernetes Secret containing a Sigstore trusted_root.json file. This enables verification against self-hosted Sigstore infrastructure (custom Fulcio CA, self-hosted Rekor instance). The Secret must contain a key named "trusted_root.json".

| Name     | Type   | Description           | Required |
| -------- | ------ | --------------------- | -------- |
| **name** | string | Name of the referent. | true     |

### ServiceTemplate.status

[↩ Parent](#servicetemplate)

status describes the observed state

| Name                                                   | Type    | Description                                                                                                                                                                                                                                                                            | Required |
| ------------------------------------------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[chartRef](#servicetemplatestatuschartref)**         | object  | chartRef is a reference to a source controller resource containing the Helm chart representing the template.                                                                                                                                                                           | false    |
| **chartVersion**                                       | string  | chartVersion represents the version of the Helm Chart associated with this template.                                                                                                                                                                                                   | false    |
| **config**                                             | JSON    | config demonstrates available parameters for template customization, that can be used when creating ClusterDeployment objects.                                                                                                                                                         | false    |
| **description**                                        | string  | description contains information about the template.                                                                                                                                                                                                                                   | false    |
| **k8sConstraint**                                      | string  | k8sConstraint describes compatible Kubernetes versions of the cluster in SemVer format.                                                                                                                                                                                                | false    |
| **observedGeneration**                                 | integer | observedGeneration is the last observed generation. *Format*: int64 *Minimum*: 1                                                                                                                                                                                                       | false    |
| **schemaConfigMapName**                                | string  | schemaConfigMapName specifies the name of the ConfigMap that contains the JSON Schema definition for Helm Chart validation. The ConfigMap's namespace is either in the system namespace for [ProviderTemplate] or is inherited from either a [ClusterTemplate] or a [ServiceTemplate]. | false    |
| **[sourceStatus](#servicetemplatestatussourcestatus)** | object  | sourceStatus reflects the status of the source.                                                                                                                                                                                                                                        | false    |
| **valid**                                              | boolean | valid indicates whether the template passed validation or not.                                                                                                                                                                                                                         | false    |
| **validationError**                                    | string  | validationError provides information regarding issues encountered during template validation.                                                                                                                                                                                          | false    |

### ServiceTemplate.status.chartRef

[↩ Parent](#servicetemplatestatus)

chartRef is a reference to a source controller resource containing the Helm chart representing the template.

| Name           | Type   | Description                                                                                                         | Required |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | -------- |
| **kind**       | enum   | Kind of the referent. *Enum*: OCIRepository, HelmChart, ExternalArtifact                                            | true     |
| **name**       | string | Name of the referent.                                                                                               | true     |
| **apiVersion** | string | APIVersion of the referent.                                                                                         | false    |
| **namespace**  | string | Namespace of the referent, defaults to the namespace of the Kubernetes resource object that contains the reference. | false    |

### ServiceTemplate.status.sourceStatus

[↩ Parent](#servicetemplatestatus)

sourceStatus reflects the status of the source.

| Name                                                                | Type     | Description                                                                                                 | Required |
| ------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------- | -------- |
| **kind**                                                            | string   | kind is the kind of the remote source.                                                                      | true     |
| **name**                                                            | string   | name is the name of the remote source.                                                                      | true     |
| **namespace**                                                       | string   | namespace is the namespace of the remote source.                                                            | true     |
| **[artifact](#servicetemplatestatussourcestatusartifact)**          | object   | artifact is the artifact that was generated from the template source.                                       | false    |
| **[conditions](#servicetemplatestatussourcestatusconditionsindex)** | []object | conditions reflects the conditions of the remote source object.                                             | false    |
| **observedGeneration**                                              | integer  | observedGeneration is the latest source generation observed by the controller. *Format*: int64 *Minimum*: 1 | false    |

### ServiceTemplate.status.sourceStatus.artifact

[↩ Parent](#servicetemplatestatussourcestatus)

artifact is the artifact that was generated from the template source.

| Name               | Type              | Description                                                                                                                                                                                                   | Required |
| ------------------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **digest**         | string            | Digest is the digest of the file in the form of ':'.                                                                                                                                                          | true     |
| **lastUpdateTime** | string            | LastUpdateTime is the timestamp corresponding to the last update of the Artifact. *Format*: date-time                                                                                                         | true     |
| **path**           | string            | Path is the relative file path of the Artifact. It can be used to locate the file in the root of the Artifact storage on the local file system of the controller managing the Source.                         | true     |
| **revision**       | string            | Revision is a human-readable identifier traceable in the origin source system. It can be a Git commit SHA, Git tag, a Helm chart version, etc.                                                                | true     |
| **url**            | string            | URL is the HTTP address of the Artifact as exposed by the controller managing the Source. It can be used to retrieve the Artifact for consumption, e.g. by another controller applying the Artifact contents. | true     |
| **metadata**       | map[string]string | Metadata holds upstream information such as OCI annotations.                                                                                                                                                  | false    |
| **size**           | integer           | Size is the number of bytes in the file. *Format*: int64                                                                                                                                                      | false    |

### ServiceTemplate.status.sourceStatus.conditions[index]

[↩ Parent](#servicetemplatestatussourcestatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |

## StateManagementProvider

[↩ Parent](#k0rdentmirantiscomv1beta1)

StateManagementProvider is the Schema for the statemanagementproviders API

| Name                                                                                                    | Type   | Description                                                                       | Required |
| ------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | -------- |
| **apiVersion**                                                                                          | string | k0rdent.mirantis.com/v1beta1                                                      | true     |
| **kind**                                                                                                | string | StateManagementProvider                                                           | true     |
| **[metadata](https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.27/#objectmeta-v1-meta)** | object | Refer to the Kubernetes API documentation for the fields of the `metadata` field. | true     |
| **[spec](#statemanagementproviderspec)**                                                                | object | spec defines the desired state                                                    | true     |
| **[status](#statemanagementproviderstatus)**                                                            | object | status describes the observed state                                               | false    |

### StateManagementProvider.spec

[↩ Parent](#statemanagementprovider)

spec defines the desired state

| Name                                                                    | Type     | Description                                                                                                                                                                                      | Required |
| ----------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **[adapter](#statemanagementproviderspecadapter)**                      | object   | adapter is an operator that translates the k0rdent API objects into provider-specific API objects. It is represented as a reference to operator object                                           | true     |
| **[provisioner](#statemanagementproviderspecprovisionerindex)**         | []object | provisioner is a set of resources required for the provider to operate. These resources reconcile provider-specific API objects. It is represented as a list of references to provider's objects | true     |
| **[provisionerCRDs](#statemanagementproviderspecprovisionercrdsindex)** | []object | provisionerCRDs is a set of references to provider-specific CustomResourceDefinition objects, which are required for the provider to operate.                                                    | true     |
| **[selector](#statemanagementproviderspecselector)**                    | object   | selector is label selector to be used to filter the [ServiceSet] objects to be reconciled.                                                                                                       | true     |
| **suspend**                                                             | boolean  | suspend suspends the StateManagementProvider. Suspending a StateManagementProvider will prevent the adapter from reconciling any resources.                                                      | false    |

### StateManagementProvider.spec.adapter

[↩ Parent](#statemanagementproviderspec)

adapter is an operator that translates the k0rdent API objects into provider-specific API objects. It is represented as a reference to operator object

| Name              | Type   | Description                                                                         | Required |
| ----------------- | ------ | ----------------------------------------------------------------------------------- | -------- |
| **apiVersion**    | string | apiVersion is the API version of the resource                                       | true     |
| **kind**          | string | kind is the kind of the resource                                                    | true     |
| **name**          | string | name is the name of the resource                                                    | true     |
| **namespace**     | string | namespace is the namespace of the resource                                          | true     |
| **readinessRule** | string | readinessRule is a CEL expression that evaluates to true when the resource is ready | true     |

### StateManagementProvider.spec.provisioner[index]

[↩ Parent](#statemanagementproviderspec)

ResourceReference is a cross-namespace reference to a resource

| Name              | Type   | Description                                                                         | Required |
| ----------------- | ------ | ----------------------------------------------------------------------------------- | -------- |
| **apiVersion**    | string | apiVersion is the API version of the resource                                       | true     |
| **kind**          | string | kind is the kind of the resource                                                    | true     |
| **name**          | string | name is the name of the resource                                                    | true     |
| **namespace**     | string | namespace is the namespace of the resource                                          | true     |
| **readinessRule** | string | readinessRule is a CEL expression that evaluates to true when the resource is ready | true     |

### StateManagementProvider.spec.provisionerCRDs[index]

[↩ Parent](#statemanagementproviderspec)

ProvisionerCRD is a GVRs for a custom resource reconciled by provisioners

| Name          | Type     | Description                                               | Required |
| ------------- | -------- | --------------------------------------------------------- | -------- |
| **group**     | string   | group is the API group of the resources                   | true     |
| **resources** | []string | resources is the list of resources under given APIVersion | true     |
| **version**   | string   | version is the API version of the resources               | true     |

### StateManagementProvider.spec.selector

[↩ Parent](#statemanagementproviderspec)

selector is label selector to be used to filter the [ServiceSet] objects to be reconciled.

| Name                                                                              | Type              | Description                                                                                                                                                                                                                                                     | Required |
| --------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **[matchExpressions](#statemanagementproviderspecselectormatchexpressionsindex)** | []object          | matchExpressions is a list of label selector requirements. The requirements are ANDed.                                                                                                                                                                          | false    |
| **matchLabels**                                                                   | map[string]string | matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed. | false    |

### StateManagementProvider.spec.selector.matchExpressions[index]

[↩ Parent](#statemanagementproviderspecselector)

A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.

| Name         | Type     | Description                                                                                                                                                                                                                                | Required |
| ------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| **key**      | string   | key is the label key that the selector applies to.                                                                                                                                                                                         | true     |
| **operator** | string   | operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.                                                                                                                       | true     |
| **values**   | []string | values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch. | false    |

### StateManagementProvider.status

[↩ Parent](#statemanagementprovider)

status describes the observed state

| Name                                                            | Type     | Description                                                              | Required |
| --------------------------------------------------------------- | -------- | ------------------------------------------------------------------------ | -------- |
| **[conditions](#statemanagementproviderstatusconditionsindex)** | []object | conditions is a list of conditions for the state management provider     | false    |
| **ready**                                                       | boolean  | ready is true if the state management provider is valid *Default*: false | false    |

### StateManagementProvider.status.conditions[index]

[↩ Parent](#statemanagementproviderstatus)

Condition contains details for one aspect of the current state of this API Resource.

| Name                   | Type    | Description                                                                                                                                                                                                                                                                                                                     | Required |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **lastTransitionTime** | string  | lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed. If that is not known, then using the time when the API field changed is acceptable. *Format*: date-time                                                                        | true     |
| **message**            | string  | message is a human readable message indicating details about the transition. This may be an empty string.                                                                                                                                                                                                                       | true     |
| **reason**             | string  | reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty. | true     |
| **status**             | enum    | status of the condition, one of True, False, Unknown. *Enum*: True, False, Unknown                                                                                                                                                                                                                                              | true     |
| **type**               | string  | type of condition in CamelCase or in foo.example.com/CamelCase.                                                                                                                                                                                                                                                                 | true     |
| **observedGeneration** | integer | observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance. *Format*: int64 *Minimum*: 0        | false    |
