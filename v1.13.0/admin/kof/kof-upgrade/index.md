# Upgrading KOF

## Data Backup

Before migrating or upgrading, it's recommended to create a backup of your Victoria Logs and Victoria Metrics data. You can export the data from the regional cluster endpoints to local files using the following commands. Repeat the describe procedure for each of your regional cluster if needed.

1. Lookup the regional cluster configmap named `kof-<cluster-name>` in the `kcm-system` namespace on the management cluster.

   ```
   kubectl get cm kof-<cluster-name> -n kcm-system
   ```

1. Note the `read_logs_endpoint`, `read_metrics_endpoint`, and other endpoints values from the configmap.

1. Ensure that you have enough free disk space (e.g. check the total used size of volumes allocated to your regional cluster). Victoria Logs/Metrics usually compress the data. Commands to fetch the data compress data too, but it stores data in a JSON line format, so requires 5 times more space.

1. Ensure the connectivity to the regional cluster (e.g. do it on the Mothership cluster that surely has connectivity). If you are using Istio service mesh, consider to run a container in the Mothership cluster with attached properly sized volume in the kof namespace for connectivity to regional cluster endpoints. Check the k0rdent [cluster documentation](https://docs.k0rdent.io/v1.13.0/admin/clusters/deploy-cluster/index.md) to retrieve kubernetes configuration.

### Backup Victoria Metrics

To backup all metrics data to a local file (`victoria-metrics-backup.gz`):

```
curl -H 'Accept-Encoding: gzip' -sSN \
  -u "<username>:<password>" \
  <read_metrics_endpoint>/api/v1/export?reduce_mem_usage=1 \
  -d 'match[]={__name__!=""}' \
  > victoria-metrics-backup.gz
```

To restore all metrics to a regional cluster from a local file run:

Without Istio servicemesh:

```
KUBECONFIG=kubeconfig kubectl port-forward svc/vminsert-cluster 8480:8480 -n kof # use kubeconfig of regional cluster to import data

curl -H 'Content-Encoding: gzip' -sSX POST \
  -T victoria-metrics-backup.gz \
  http://localhost:8480/insert/0/prometheus/api/v1/import
```

With Istio servicemesh:

```
curl -H 'Content-Encoding: gzip' -sSX POST \
  -T victoria-metrics-backup.gz \
  http://<CLUSTER_NAME>-vminsert:8480/insert/0/prometheus/api/v1/import
```

- This command fetches all metrics from the old regional cluster and saves them as a gzip-compressed file.
- You can later use this file for migration or restoration by uploading it to the new cluster.

### Backup Victoria Logs

Before querying logs increase the "search.maxQueryDuration" value for the `kof-storage-victoria-logs-cluster-vlselect` deployment which is just a 30s by default and not enough to query all logs at one request.

```
KUBECONFIG=kubeconfig kubectl edit deployment/kof-storage-victoria-logs-cluster-vlselect -n kof # use kubeconfig of regional cluster to import data
```

Edit and save the deployment spec to add `search.maxQueryDuration` argument (remove it after you finish the backup).

```
spec:
  template:
    spec:
      containers:
      - args:
        - --search.maxQueryDuration=24h
```

To backup all logs data to a local file (`victoria-logs-backup.gz`):

```
curl -H 'Accept-Encoding: gzip' -sSN \
  -u "<username>:<password>" \
  <read_logs_endpoint>/select/logsql/query \
  -d 'query=*' > victoria-logs-backup.gz
```

- This command fetches all logs from the old regional cluster and saves them as a gzip-compressed file.
- You can later use this file for migration or restoration by uploading it to the new cluster.

To restore all logs to a regional cluster from a local file run:

Without Istio servicemesh:

```
KUBECONFIG=kubeconfig kubectl port-forward svc/kof-storage-victoria-logs-cluster-vlinsert 9481:9481 -n kof # use kubeconfig of regional cluster to import data

curl -H 'Content-Encoding: gzip' -sSX POST \
  -T victoria-logs-backup.gz \
  http://localhost:9481/insert/jsonline
```

*N.B.* the default `write_logs_endpoint` ends with `/insert/opentelemetry/v1/logs`: replace it with `/insert/jsonline`.

With Istio servicemesh:

```
curl -H 'Content-Encoding: gzip' -sSX POST \
  -T victoria-logs-backup.gz \
  http://<CLUSTER_NAME>-logs-insert:9481/insert/jsonline
```

**Notes:**

- Replace `<username>:<password>`, `<read_metrics_endpoint>`, `<read_logs_endpoint>`, etc with your actual credentials and endpoints (lookup the `storage-vmuser-credentials` secret in the `kof` namespace for basic authentication credentials if you are not using Istio servicemesh)
- For chunked or filtered backups, refer to the [official documentation](https://docs.victoriametrics.com/victorialogs/querying/#querying-logs) for available query options.
- Ensure you have sufficient disk space for the backup files.

## Data migration to a new regional cluster

This section describes the process for migrating data to a new KOF regional cluster, including both the cluster migration steps and the detailed procedure for migrating Victoria Logs and Metrics data.

### Migration Overview

1. **Deploy a new kof-regional cluster.**
1. **Add `k0rdent.mirantis.com/kof-regional-cluster-name` label** to a child ClusterDeployment to point all collectors to the new regional cluster.
1. **Ensure metrics and logs are available** for the child cluster, confirming the new regional cluster is operational.
1. **Change all other child clusters** from the old regional cluster to the new one.
1. **Start the data migration.**
1. **Ensure that the data is migrated and explorable**
1. **Delete old kof-regional cluster**
1. **Remove the label from child ClusterDeployments.**

### Victoria Logs and Metrics Data Migration

Follow these steps to migrate Victoria Logs and Metrics data from the old regional cluster to the new one:

1. **Lookup the old regional cluster configmap** named `kof-<cluster-name>` in the `kcm-system` namespace on the management cluster.

1. **Note the `read_logs_endpoint` and `read_metrics_endpoint` values** from the configmap.

1. **Authentication and Service Mesh:**

   - If **not using Istio servicemesh**:
     - Lookup the `storage-vmuser-credentials` secret in the `kof` namespace for basic authentication credentials.
   - If **using Istio servicemesh**:
     - Copy the `istio-remote-secret-<cluster-name>` secret from the old regional cluster to the new regional cluster to enable Istio endpoints discovery.

1. **Prepare a migration environment** on the new regional cluster:

   ```
   KUBECONFIG=regional-kubeconfig kubectl run -it --rm \
     --image=alpine:latest -n kof migration -- sh

   apk update
   apk add curl pv
   ```

1. **Migrate metrics data** by running the following command (replace placeholders as needed):

   ```
   curl -H 'Accept-Encoding: gzip' -sSN \
     -u "<username>:<password>" \
     <read_metrics_endpoint>/api/v1/export?reduce_mem_usage=1 \
     -d 'match[]={__name__!=""}' \
     | pv | curl -H 'Content-Encoding: gzip' -sSX POST -T - \
     http://vminsert-cluster.kof:8480/insert/0/prometheus/api/v1/import
   ```

   Check [VictoriaMetrics API](https://docs.victoriametrics.com/victoriametrics/url-examples/#apiv1export) for more details.

   The query fetches all metrics from the old regional cluster endpoint. If you need to split migration by chunks, please refer the documentation for `match[]` filter available options (by metric name, time range, etc)

   Reset vmselect cache after the migration:

   ```
   curl -I http://vmselect-cluster.kof:8481/internal/resetRollupResultCache
   ```

1. **Migrate logs data** by running the following command (replace placeholders as needed):

   ```
   curl -H 'Accept-Encoding: gzip' -sSN \
     -u "<username>:<password>" \
     <read_logs_endpoint>/select/logsql/query \
     -d 'query=*' \
     | pv | curl -H 'Content-Encoding: gzip' -sSX POST -T - \
     http://kof-storage-victoria-logs-cluster-vlinsert.kof:9481/insert/jsonline
   ```

   Check [VictoriaLogs FAQ](https://docs.victoriametrics.com/victorialogs/faq/#how-to-export-logs-from-victorialogs) for more details.

   The query fetches all logs from the old regional cluster endpoint. If you need to split migration by chunks, please refer the documentation for `logsql` query filter available options (by stream name, time range, etc)

To migrate data with transformation please consider one of the following options:

- Backup data to a file with a JSON line format, change each json, restore the file to a new cluster
- Use the [Python script](https://github.com/k0rdent/kof/tree/main/scripts/victoria-migration) with your custom transformation function

**Explanation of curl parameters:**

- `-H 'Accept-Encoding: gzip'`: Requests gzip-compressed response to reduce bandwidth.
- `-sS`: Silent mode. Hides progress, shows error messages.
- `-N`: Disables output buffering, streaming data as it arrives.
- `-u "<username>:<password>"`: Specifies basic authentication credentials (not needed for Istio)
- `-d 'match[]={__name__!=""}'`: Sends POST data to filter all metrics.
- `| pv`: Pipes output through `pv` to monitor progress.
- Second `curl`:
- `-H 'Content-Encoding: gzip'`: Informs the server that the data is gzip-compressed.
- `-X POST`: Uses HTTP POST method.
- `-T -`: Reads data from stdin (the pipe) and uploads it.

**Notes:** Ensure you have the correct credentials and endpoints for your environment. Adjust the commands as necessary for your authentication method and network setup.

## Upgrade to any version

- Create a backup of each KOF chart values in each cluster, for example:

  ```
  # Management cluster uses default KUBECONFIG=""
  for cluster in "" regional-kubeconfig child-kubeconfig; do
    for namespace in kof istio-system; do
      for chart in $(KUBECONFIG=$cluster helm list -qn $namespace); do
        KUBECONFIG=$cluster helm get values -n $namespace $chart -o yaml \
          > values-$cluster-$chart.bak
      done
    done
  done
  ls values-*.bak
  ```

- Ideally, [create a backup](https://docs.k0rdent.io/v1.13.0/admin/backup/index.md) of everything including VictoriaMetrics/Logs data volumes.

- Open the latest version of the [Installing KOF](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/index.md) guide.

- Make sure you see the expected new version in the top navigation bar.

- Apply the guide step by step, but:

  - Skip unchanged credentials like `external-dns-aws-credentials`.

  - Before applying new YAML files, verify what has changed, for example:

    ```
    diff -u values-kof.bak kof-values.yaml
    ```

  - Run all `helm upgrade` commands with the new `--version` and files as documented.

- Do the same for other [KOF guides](https://docs.k0rdent.io/v1.13.0/admin/kof/#guides).

- Apply each relevant "Upgrade to" section of this page from older to newer.

## Upgrade to v1.11.0

### On-demand upgrade by default

In previous versions, upgrading the `kof` umbrella chart in the management cluster would lead to an instant upgrade of **all** regional and child clusters at the same time, which may be not the best strategy.

For more fine-grained control, starting from KOF 1.11.0 you can upgrade each regional and child cluster on-demand by labeling it with a new `k0rdent.mirantis.com/kof-version` like this:

```
kubectl label --overwrite cld -n kcm-system $CLUSTER_NAME \
  k0rdent.mirantis.com/kof-version=1.11.0
```

If you want to keep the old "instant upgrade" behavior, set `autoUpgrade: true` in your `kof-values.yaml` file and apply it on upgrade of the management cluster.

## Upgrade to v1.10.0

Warning

If you tested both [Istio](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#istio) and non-Istio options in the same environment, make sure that `kof` namespace has `istio-injection=enabled` label if and only if istio integration with KOF is enabled. Otherwise `kof-regional` MCS may uninstall the storage, leading to the data loss.

KOF v1.10.0 introduces:

- [Regionless](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#regionless) setup option. There are no regional clusters in this case. Child clusters send metrics/logs/traces to the management cluster for storage.
- Simplified [From Management to Management](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-management) (M2M) and [From Management to Regional](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-regional) (M2R) options. Note that `kof-storage`/`kof-collectors` are removed from `kof` umbrella chart in favor of dynamic M2M option.
- [Audit logs](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-retention/#audit-logs) in a dedicated VictoriaLogs cluster.
- S3-compatible [Cold Storage Exporter](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#cold-storage-exporter) and [Audit Logs Exporter](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#audit-logs-exporter).
- File storage to persist export data.
- Aggregation and multi-tenancy for traces.
- Vlogxy is replaced with VLCluster multi-level selection.
- Example of [Auto-instrumentation](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-tracing/#auto-instrumentation) and OpenTelemetry [SDK usage](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-tracing/#instrumentation-with-sdk) in kof-operator.

### Upgrade Procedure

1. Get current Helm values of umbrella chart:

   ```
   helm get values -n kof kof -o yaml > kof-values.yaml
   ```

1. Run this command before upgrading KCM, otherwise the `kof-collectors` on child clusters will keep reinstalling until the KOF upgrade. It shouldn't lead to data loss, but for a smoother experience run this command:

   ```
   kubectl patch helmrelease kof-regional -n kof --type=merge -p '{"spec":{"values":{"collectors":{"opentelemetry-kube-stack":{"collectors":{"target-allocator":{"volumes":[{"name":"fix","emptyDir":{}}],"volumeMounts":[{"name":"fix","mountPath":"/tmp/fix"}]},"cluster":{"volumes":[{"name":"fix","emptyDir":{}}],"volumeMounts":[{"name":"fix","mountPath":"/tmp/fix"}]}}}}}}}'
   ```

1. Follow the [instructions](https://docs.k0rdent.io/v1.13.0/admin/upgrade/index.md) to upgrade KCM.

1. If you are using [k0rdent-istio](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#istio):

   Do **not** upgrade KOF before starting the Istio upgrade.

   Deploy new k0rdent-istio chart:

   ```
   helm upgrade -i --reset-values --wait --create-namespace -n istio-system k0rdent-istio \
     oci://ghcr.io/k0rdent/istio/charts/k0rdent-istio \
     --version 0.6.0 \
     --set cert-manager-service-template.enabled=false \
     --set "istiod.meshConfig.extensionProviders[0].name=otel-tracing" \
     --set "istiod.meshConfig.extensionProviders[0].opentelemetry.port=4317" \
     --set "istiod.meshConfig.extensionProviders[0].opentelemetry.service=kof-collectors-daemon-collector.kof.svc.cluster.local" \
     --set-json 'gateway.resource.spec.servers[0]={"port":{"number":15443,"name":"tls","protocol":"TLS"},"tls":{"mode":"AUTO_PASSTHROUGH"},"hosts":["{clusterName}-vmauth.kof.svc.cluster.local"]}'
   ```

   Use this command to remove orphaned resources:

   ```
   kubectl get mcs -o name | grep "ca-cert-propagation-" | xargs -r kubectl delete
   ```

1. If you stored data [from management to management](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-management)

   We're now using a different approach to store management data, which you can learn about [here](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-management). To seamlessly migrate to the new approach, follow these steps:

   Remove orphaned HelmReleases:

   ```
   kubectl patch helmrelease kof-storage -n kof --type merge -p '{"spec":{"suspend":true}}'
   kubectl delete helmrelease kof-storage -n kof

   kubectl patch helmrelease kof-collectors -n kof --type merge -p '{"spec":{"suspend":true}}'
   kubectl delete helmrelease kof-collectors -n kof
   ```

   Run this command to modify the `kof-values.yaml`. You need to specify the `persistentVolume` size to be exactly the same as your current PV size.

   ```
   yq -i '
     ."kof-child".values.fromManagement.toManagementCluster.enabled = true |
     ."kof-child".values.fromManagement.storage."victoria-logs-cluster".enabled = true |
     ."kof-child".values.fromManagement.storage."victoria-logs-cluster".vlstorage.persistentVolume.size = "10Gi" |
     ."kof-child".values.fromManagement.storage."victoria-traces-cluster".enabled = true |
     ."kof-child".values.fromManagement.storage."victoria-traces-cluster".vtstorage.persistentVolume.size = "10Gi"
   ' kof-values.yaml
   ```

1. If you stored data [from management to regional](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-regional)

   We're now using a different approach to store management data, which you can learn about [here](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-storing/#from-management-to-regional). To seamlessly migrate to the new approach, follow these steps:

   Remove orphaned HelmRelease:

   ```
   kubectl patch helmrelease kof-collectors -n kof --type merge -p '{"spec":{"suspend":true}}'
   kubectl delete helmrelease kof-collectors -n kof
   ```

   Run this command to modify the `kof-values.yaml`. Change the `REGIONAL_CLUSTER_NAME` in this command to send data from management to the cluster you want.

   ```
   yq -i '
     ."kof-child".values.fromManagement.toRegionalCluster.name = <REGIONAL_CLUSTER_NAME>
   ' kof-values.yaml
   ```

1. Run this command to upgrade KOF to the newer version:

   ```
   helm upgrade -i --reset-values \
     --create-namespace -n kof kof \
     -f kof-values.yaml \
     oci://ghcr.io/k0rdent/kof/charts/kof \
     --version 1.10.0
   ```

1. Run this command to remove the workaround added in step 2. Otherwise you may experience collector crashes:

   ```
   kubectl patch helmrelease kof-regional -n kof --type=json -p '[
     {"op":"remove","path":"/spec/values/collectors/opentelemetry-kube-stack/collectors/target-allocator/volumes"},
     {"op":"remove","path":"/spec/values/collectors/opentelemetry-kube-stack/collectors/target-allocator/volumeMounts"},
     {"op":"remove","path":"/spec/values/collectors/opentelemetry-kube-stack/collectors/cluster"}
   ]'
   ```

1. Follow the [KOF Verification](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/index.md) guide to ensure KOF is functioning correctly.

## Upgrade to v1.9.0

KOF v1.9.0 introduces a [Gateway API](http://gateway-api.sigs.k8s.io/) support.

### Upgrade Procedure

1. **Get current Helm values of umbrella chart**:

   ```
   helm get values -n kof kof -o yaml > kof-values.yaml
   ```

1. **Migrate to Gateway API from Nginx Ingress**

   Nginx Ingress will be removed and Envoy Gateway be created instead. That might cause a downtime while DNS is propagated from Nginx Ingress to Gateway IP address. If the downtime is not acceptable, consider deploying a new regional cluster with Gateway API and following the [migration to a new cluster](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#data-migration-to-a-new-regional-cluster)

   Update kof-values.yaml:

   Switch regional clusters to Envoy Gateway

   ```
   kof-regional:
     values:
       ingress-nginx:
         enabled: false
       envoy-gateway:
         enabled: true
   ```

   If you are using [DNS auto-config](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#dns-auto-config) DNS will be switched automatically.

   In case of [Manual DNS config](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/#manual-dns-config), apply gateway address.

1. **Upgrade the umbrella chart**:

   ```
   helm upgrade -i --reset-values --wait \
     --create-namespace -n kof kof \
     -f kof-values.yaml \
     oci://ghcr.io/k0rdent/kof/charts/kof \
     --version 1.9.0
   ```

## Upgrade to v1.8.0

### KOF Upgrade

KOF v1.8.0 introduces a new umbrella chart that consolidates the installation of all KOF components using FluxCD for orchestration. This represents a significant structural change in how KOF is deployed.

#### Key Changes

- **New umbrella chart**: The `kof` chart now manages the installation of operators, mothership, storage, and collectors components.
- **victoria-metrics-operator**: Now installed by the umbrella chart instead of as a dependency of `kof-mothership`.
- **Single deployment command**: Replaces the previous multi-step installation process.

#### Important: Backup Required

**Before upgrading to v1.8.0, you MUST create a backup of your Victoria Metrics and Victoria Logs data.**

The structural changes may require reinstallation of storage components, which could result in data loss if backups are not available. Follow the [Data Backup](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#data-backup) section at the top of this page to create backups of all your regional clusters.

#### Upgrade Procedure

1. **Create backups** as described in the [Data Backup](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#data-backup) section for all regional clusters.

1. **Backup current Helm values** for all KOF charts:

   ```
   helm get values -n kof kof-operators -o yaml > kof-operators-values.bak
   helm get values -n kof kof-mothership -o yaml > kof-mothership-values.bak
   helm get values -n kof kof-regional -o yaml > kof-regional-values.bak 2>/dev/null || true
   helm get values -n kof kof-child -o yaml > kof-child-values.bak 2>/dev/null || true
   helm get values -n kof kof-storage -o yaml > kof-storage-values.bak 2>/dev/null || true
   helm get values -n kof kof-collectors -o yaml > kof-collectors-values.bak 2>/dev/null || true
   ```

1. **Create new values file** for the umbrella chart. Merge your existing values into the new structure:

   Create `kof-values.yaml` with values nested under component keys. For example, if your `kof-mothership-values.bak` contains:

   ```
   kcm:
     kof:
       mcs:
         kof-aws-dns-secrets:
           matchLabels:
             k0rdent.mirantis.com/kof-aws-dns-secrets: "true"
           secrets:
             - external-dns-aws-credentials
   ```

   Transform it to:

   ```
   kof-mothership:
     values:
       kcm:
         kof:
           mcs:
             kof-aws-dns-secrets:
               matchLabels:
                 k0rdent.mirantis.com/kof-aws-dns-secrets: "true"
               secrets:
                 - external-dns-aws-credentials
   ```

   Note

   `victoria-metrics-operator` helm chart is moved out of `kof-mothership` helm chart. If you have modified values for `victoria-metrics-operator` helm chart, move them under this section:

   ```
   victoria-metrics-operator:
     values:
   ```

   Alternative: bash script that creates `kof-values.yaml` automatically

   ```
   touch kof-values.yaml
   for filename in kof-*-values.bak; do
     component="${filename%-values.bak}"
     yq -i ".$component.values = load(\"$filename\")" kof-values.yaml
   done

   yq -i '
     .victoria-metrics-operator.values = .kof-mothership.values.victoria-metrics-operator
     | del(.kof-mothership.values.victoria-metrics-operator)
     | del(.victoria-metrics-operator.values | select(. == null))
   ' kof-values.yaml
   ```

1. **Patch VictoriaMetrics Operator CRDs upgrade config**:

Run the following command to enable automatic CRD upgrades for `victoria-metrics-operator` during the helm upgrade:

```
yq -i '
  ."kof-regional".values.storage."victoria-metrics-operator".crds.upgrade.enabled = true |
  ."kof-regional".values.storage."victoria-metrics-operator".crds.upgrade.forceConflicts = true |
  ."kof-regional".values.storage."victoria-metrics-operator".crds.upgrade.podLabels."sidecar.istio.io/inject" = "false"
' kof-values.yaml
```

1. **Upgrade to the umbrella chart**:

   ```
   helm upgrade -i --reset-values --wait \
     --create-namespace -n kof kof \
     -f kof-values.yaml \
     oci://ghcr.io/k0rdent/kof/charts/kof \
     --version 1.8.0
   ```

   The umbrella chart will take ownership of existing resources and upgrade them in place.

#### Verification

1. After upgrade, follow the [KOF Verification](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/index.md) guide to ensure KOF is functioning correctly.
1. **(If needed) Restore data** from backups if any storage components were reinstalled and verification shows data loss. Follow the restore procedures in the [Data Backup](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#data-backup) section.

### Istio Upgrade

Notice

This section is for users of **k0rdent-istio** only.

Use this command to upgrade Istio:

```
 helm upgrade -i --reset-values --wait --create-namespace -n istio-system k0rdent-istio \
    oci://ghcr.io/k0rdent/istio/charts/k0rdent-istio \
    --version 0.4.0 \
    --set cert-manager-service-template.enabled=false \
    --set "istiod.meshConfig.extensionProviders[0].name=otel-tracing" \
    --set "istiod.meshConfig.extensionProviders[0].opentelemetry.port=4317" \
    --set "istiod.meshConfig.extensionProviders[0].opentelemetry.service=kof-collectors-daemon-collector.kof.svc.cluster.local" \
    --set-json 'gateway.resource.spec.servers[0]={"port":{"number":15443,"name":"tls","protocol":"TLS"},"tls":{"mode":"AUTO_PASSTHROUGH"},"hosts":["{clusterName}-vmauth.kof.svc.cluster.local"]}'
```

## Upgrade to v1.7.0

Notice the big changes:

- Grafana installation and automatic configuration are now disabled in KOF by default. You can [install and enable Grafana](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-grafana/index.md) or [use KOF without Grafana](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-using/index.md).

- [Tracing](https://docs.k0rdent.io/next/admin/kof/kof-tracing/) now uses VictoriaTraces instead of Jaeger.

- [Multi-tenancy](https://docs.k0rdent.io/next/admin/kof/kof-multi-tenancy/) was added, enabled by `k0rdent.mirantis.com/kof-tenant-id` label.

- Starting from v1.7.0, there is no need to use the `k0rdent.mirantis.com/kof-storage-secret` label to propagate the storage secret. From this version onward, storage secrets are automatically created and propagated to the corresponding cluster. Now each cluster has its own secrets and VMUser, which improves security.

- If you used secret generation and secret propagation values, there are major changes.

  Before:

  ```
  kcm:
    kof:
      clusterProfiles:
        kof-storage-secrets:
          matchLabels:
            k0rdent.mirantis.com/kof-storage-secrets: "true"
          create_secrets: true
          secrets:
            - storage-vmuser-credentials
            - jaeger-admin-credentials
            - jaeger-admin-htpasswd
          htpasswdFrom:
            jaeger-admin-htpasswd: jaeger-admin-credentials
  ```

  Now:

  ```
  kcm:
    kof:
      mcs:
        # This section is not active in values by default
        # It is included here only as an example of how to create secret propagation
        kof-storage-secrets:
          matchLabels:
            k0rdent.mirantis.com/kof-storage-secrets: "true"
          secrets:
            - storage-vmuser-credentials

      # -- Generation of secrets used by kof components.
      # Generate random username/password if secret not found.
      secrets:
        kof-storage-secrets:
          # htpasswdFrom: storage-vmuser-credentials
          secrets:
            - storage-vmuser-credentials
  ```

  Update your values to match the new structure.

- The previous storage secret propagation will be automatically disabled and this secret will be used only for the management cluster. If you use these credentials for purposes beyond VMUser, you will need to add values to enable propagation for this secret.

  ```
  kcm:
    kof:
      mcs:
        kof-storage-secrets:
          matchLabels:
            k0rdent.mirantis.com/kof-storage-secrets: "true"
          secrets:
            - storage-vmuser-credentials
  ```

- If you want to continue using this secret as regional storage credentials, apply the following values in `kof-regional` values:

  ```
  storage:
    victoriametrics:
      vmauth:
        vmuser:
          enabled: true
          credentials:
            username_key: username
            password_key: password
            credentials_secret_name: storage-vmuser-credentials
  ```

## Upgrade to v1.6.0

Before upgrading `kof-mothership`, ensure the following steps are completed:

1. Upgrade the `kof-operators` chart using the `--take-ownership` flag:

   ```
   helm upgrade --take-ownership \
     --reset-values --wait -n kof kof-operators \
     oci://ghcr.io/k0rdent/kof/charts/kof-operators --version 1.6.0
   ```

1. Obtain the `regional-kubeconfig` file during the [KOF Verification](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/index.md) step and make sure to upgrade `kof-operators` using the `--take-ownership` flag on each KOF Regional cluster:

   ```
   KUBECONFIG=regional-kubeconfig helm upgrade --take-ownership \
     --reset-values --wait -n kof kof-operators \
     oci://ghcr.io/k0rdent/kof/charts/kof-operators --version 1.6.0
   ```

This step will not be required in future upgrades.

### Istio Upgrade

Notice

This section is for users of **k0rdent-istio** only.

Starting from k0rdent Istio v0.2.0, the Istio charts have been merged into a single chart called `k0rdent-istio`, replacing the previously used `k0rdent-istio-base` and `k0rdent-istio` charts. In k0rdent Istio v0.2.0, namespace creation with Istio sidecar injection was removed from the Istio charts. As a result, starting from the new KOF version, the kof namespace is created by KOF with the Istio injection label applied.

Important

You must upgrade KCM to v1.6.0 before upgrading KOF.

To prevent data loss and ensure a smooth migration, follow these steps:

#### 1. Back up data from all remote clusters

If you follow all instructions, KOF should not be uninstalled during the Istio upgrade process. However, to avoid potential data loss, perform the following step:

Follow the instructions in [Back Up Data from Istio Clusters](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#1-back-up-data-from-istio-clusters) from the v1.5.0 upgrade guide.

#### 2. Patch MultiClusterServices

To uninstall Istio without uninstalling KOF, remove the Istio dependency from the Istio `MultiClusterService` resources using the following commands:

```
kubectl patch mcs kof-istio-regional-cluster \
  --type=json \
  -p='[{"op":"remove","path":"/spec/dependsOn"}]'

kubectl patch mcs kof-istio-child-cluster \
  --type=json \
  -p='[{"op":"remove","path":"/spec/dependsOn"}]'
```

#### 3. Remove annotations from the KOF namespace on all remote clusters

Remove the annotations from the KOF namespace across all remote clusters to break the link with Sveltos resources and prevent the namespace from being uninstalled during the Istio upgrade.

```
KUBECONFIG=remote-kubeconfig kubectl patch namespace kof \
  --type=merge \
  -p='{"metadata":{"annotations":null}}'
```

#### 4. Uninstall old Istio resources on the management cluster

Use the following commands to uninstall the old Istio charts on the **management** cluster:

```
helm uninstall --wait -n istio-system k0rdent-istio
helm uninstall --wait -n istio-system k0rdent-istio-base
kubectl delete namespace istio-system --wait
kubectl get crd -o name | grep --color=never 'istio.io' | xargs kubectl delete 
kubectl get mcs -o name | grep "remote-secret-propagation-" | xargs -r kubectl delete
```

#### 5. Upgrade KOF

First upgrade the KOF operator using `--take-ownership` by following the instructions at the beginning of the [Upgrade to v1.6.0 version](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#upgrade-to-v160) section. After that, upgrade the KOF components as usual (kof-mothership, kof-regional, kof-child, etc.).

#### 6. Deploy the new Istio chart

Instead of installing two separate charts (`k0rdent-istio-base` and `k0rdent-istio`), install the single chart:

```
helm upgrade -i --reset-values --wait --create-namespace -n istio-system k0rdent-istio \
  oci://ghcr.io/k0rdent/istio/charts/k0rdent-istio --version 0.2.0 \
  --set cert-manager-service-template.enabled=false \
  --set "istiod.meshConfig.extensionProviders[0].name=otel-tracing" \
  --set "istiod.meshConfig.extensionProviders[0].opentelemetry.port=4317" \
  --set "istiod.meshConfig.extensionProviders[0].opentelemetry.service=kof-collectors-daemon-collector.kof.svc.cluster.local"
```

#### 7. Restart KOF pods

Wait until Istio is fully installed on the management and remote clusters, then restart the KOF pods using the following command:

```
kubectl delete pods -n kof --all
```

To restart KOF pods on a remote cluster, use:

```
KUBECONFIG=remote-kubeconfig kubectl delete pods -n kof --all
```

#### 8. (Optional) Restore Data

If, for some reason, your data on regional clusters was corrupted or KOF was uninstalled during the Istio upgrade process, follow the instructions in [Restore Data](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#9-restore-data)

## Upgrade to v1.5.0

Note

To use the new [KCM Regional Clusters](https://docs.k0rdent.io/v1.13.0/admin/regional-clusters/index.md) with KOF, please apply the [KCM Region With KOF](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-kcm-region/index.md) guide on top of the steps below.

**Important!!!**

Notice

This is for users of **kof-istio** only.

Starting from the **v1.5.0** release, Istio has been moved to a separate repository, which changes the installation and upgrade process. Upgrading KOF **will trigger a complete uninstallation** of all components across Istio clusters. To prevent data loss and ensure a smooth migration, you must carefully follow the steps in the given order. Again, the steps below are only required if any Istio clusters were deployed.

### 1. Back Up Data from Istio Clusters

Note

Perform all backup steps in this section **for each Istio cluster** individually. Each cluster must have its own backup before proceeding with the upgrade.

#### Create a PersistentVolumeClaim

Create a `PersistentVolumeClaim` named `backup-pvc` on the management cluster:

```
kubectl apply -f - <<EOF
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: backup-pvc
  namespace: kof
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 1Gi # Adjust according to your data size
  storageClassName: standard
EOF
```

Note

To estimate how much storage you need for the backup, open the [kof-ui](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-using/#kof-ui), navigate to the `VictoriaMetrics/Logs` section, and click the `VictoriaMetrics storage` pod name on the cluster you want to back up. Find the `Data Size` metric and multiply this value by at least two (or by at least five for VictoriaLogs). This is because the metric shows data compressed using the VictoriaMetrics algorithm, while the backup will be stored in a simple gzip format, which does not compress as efficiently.

#### Create a Backup Pod with `curl`

Deploy a temporary pod for performing backups on the management cluster:

```
kubectl apply -f - <<EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backup-deployment
  namespace: kof
spec:
  replicas: 1
  selector:
    matchLabels:
      app: backup-deployment
  template:
    metadata:
      labels:
        app: backup-deployment
    spec:
      containers:
      - name: backup
        image: curlimages/curl:latest
        command: ["/bin/sleep", "infinity"]
        volumeMounts:
        - mountPath: /home/curl_user
          name: backup-volume
      volumes:
      - name: backup-volume
        persistentVolumeClaim:
          claimName: backup-pvc
EOF
```

#### Retrieve Cluster Endpoints

Locate the regional cluster `ConfigMap` named `kof-<cluster-name>` in the `kcm-system` namespace of the management cluster.

Record the following endpoint values:

- read_logs_endpoint
- read_metrics_endpoint

#### Connect to the Backup Pod

```
kubectl exec -it -n kof <BACKUP_DEPLOYMENT_POD_NAME> -- /bin/sh
```

#### Back Up VictoriaMetrics/Logs Data

For instructions on creating backups of VictoriaMetrics and log data, refer to the [Data Backup](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#data-backup) section.

#### (Optional) Download Backups Locally

```
kubectl cp -n kof <BACKUP_DEPLOYMENT_POD_NAME>:victoria-metrics-backup.gz ./victoria-metrics-backup.gz
kubectl cp -n kof <BACKUP_DEPLOYMENT_POD_NAME>:victoria-logs-backup.gz ./victoria-logs-backup.gz
```

### 2. Clean Up the Old Istio Clusters

Important

Ensure that both `VictoriaMetrics` and `VictoriaLogs` backup files have been successfully created and verified before the cluster cleanup.

#### Pause Synchronization on Managed Clusters

Before starting the cleanup, execute the following command on the management cluster:

```
kubectl scale --replicas=0 deployment/addon-controller -n projectsveltos
```

This command temporarily pauses synchronization between the management cluster and all managed clusters. It ensures that no old configurations are applied during the cleanup process.

#### Cleanup Old KOF Components

Use the `kof-nuke.bash` script (located in the `kof/script` directory) to completely remove all old `kof` resources from the remote cluster.

Run the script for each **regional** and **child** cluster, for example:

```
export KUBECONFIG=regional-kubeconfig && ls $KUBECONFIG && scripts/kof-nuke.bash
```

Cleanup typically takes 1–5 minutes, depending on the cluster size and network speed.

#### Cleanup Old Istio Components

Remove old Istio components for each **regional** and **child** cluster

```
export KUBECONFIG=regional-kubeconfig

helm uninstall --wait -n istio-system kof-istio-gateway
helm uninstall --wait -n istio-system kof-istio
helm uninstall --wait -n istio-system cert-manager
kubectl delete namespace istio-system --wait
kubectl get crd -o name | grep --color=never 'istio.io' | xargs kubectl delete
```

Once the cleanup of all regional and child clusters is complete, run `unset KUBECONFIG` to use the **management** cluster in the next steps.

### 3. Remove the Old Istio Chart

Remove the old Istio release and related resources from the management cluster:

```
helm un -n istio-system kof-istio
kubectl delete namespace istio-system --wait
kubectl get crd -o name | grep --color=never 'istio.io' | xargs kubectl delete
```

### 4. Deploy New Istio Release

Install the new Istio release to the management cluster.

#### Install the `k0rdent-istio-base` Chart

```
helm upgrade -i --wait \
  --create-namespace -n istio-system k0rdent-istio-base \
  --set cert-manager-service-template.enabled=false \
  --set injectionNamespaces="{kof}" \
  oci://ghcr.io/k0rdent/istio/charts/k0rdent-istio-base --version 0.1.0
```

**Notes:**

- `cert-manager-service-template.enabled=false` disables the deployment of the cert-manager service template. It should already be deployed as part of KOF.
- `injectionNamespaces="{kof}"` ensures Istio sidecars are injected only into the `kof` namespace. To inject sidecars into additional namespaces, list them comma-separated: `{kof,<YOUR_NAMESPACE>}`.

#### Install the `k0rdent-istio` Chart

```
helm upgrade -i --wait -n istio-system k0rdent-istio \
  --set cert-manager-service-template.enabled=false \
  --set "istiod.meshConfig.extensionProviders[0].name=otel-tracing" \
  --set "istiod.meshConfig.extensionProviders[0].opentelemetry.port=4317" \
  --set "istiod.meshConfig.extensionProviders[0].opentelemetry.service=kof-collectors-daemon-collector.kof.svc.cluster.local" \
  oci://ghcr.io/k0rdent/istio/charts/k0rdent-istio --version 0.1.0
```

### 5. Upgrade the KOF Version

Upgrade KOF to the target version following standard upgrade procedures.

### 6. Restart the KOF Pods

You must restart the KOF pods on the management cluster to update the `istio-proxy` sidecar. Without restarting, you may encounter connection errors or Istio pod crashes.

```
kubectl delete pod --all -n kof
```

**Notes:**

- If you have additional namespaces with Istio sidecar injection, make sure to restart pods in those namespaces as well.
- Restarting ensures all pods run with the updated Istio configuration and sidecar versions.

### 7. Resume Sveltos Synchronization

Resume synchronization between the management cluster and all managed (regional and child) clusters.

Run the following command on the management cluster:

```
kubectl scale --replicas=1 deployment/addon-controller -n projectsveltos
```

### 8. Add New Labels to ClusterDeployment

To enable Istio on your clusters, you need to add two new labels to the corresponding ClusterDeployment resources.

- `k0rdent.mirantis.com/istio-role: member` - Apply this label to СlustersDeployment where Istio should be installed.
- `k0rdent.mirantis.com/istio-gateway: "true"` - Apply this label only to regional clusters to install Istio gateway.

### 9. Restore Data

Use the backup created in step 2 to restore VictoriaMetrics and VictoriaLogs data.

#### Connect to the Backup Pod

```
kubectl exec -it -n kof <BACKUP_DEPLOYMENT_POD_NAME> -- /bin/sh
```

#### Restore VictoriaMetrics/Logs Data

Follow the restore steps in the [Data Backup](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-upgrade/#data-backup) section to import backups into VM/VL.

## Upgrade to v1.4.0

- `PromxyServerGroup` CRD was moved from the `crds/` directory to the `templates/` directory for auto-upgrade.

- Please use `--take-ownership` on upgrade of `kof-mothership` to 1.4.0:

  ```
  helm upgrade --take-ownership \
    --reset-values --wait -n kof kof-mothership -f mothership-values.yaml \
    oci://ghcr.io/k0rdent/kof/charts/kof-mothership --version 1.4.0
  ```

- This will not be required in future upgrades.

## Upgrade to v1.3.0

Before upgrading any helm chart:

- If you have customized [VMCluster or VMAlert resources](https://github.com/k0rdent/kof/blob/v1.2.1/charts/kof-mothership/values.yaml#L169) then update your resources accordingly to the [new values under "spec"](https://github.com/k0rdent/kof/blob/v1.3.0/charts/kof-mothership/values.yaml#L167).

- If you have customized VMCluster/VMAlert resources using the "k0rdent.mirantis.com/kof-storage-values" cluster annotation, then keep the old but put new values first to reconcile the new `ClusterDeployment` configuration on the current release, **then** run the helm charts upgrade. After regional clusters have the new `kof-storage` helm chart installed, you can remove old values from the cluster annotation.

- If you have set `storage` values of the `kof-regional` chart, update them in the same way.

- If you are not using [Istio](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#istio), then on the step 8 of the [Management Cluster](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#management-cluster) upgrade please apply this temporary workaround for the [Reconciling MultiClusterService](https://github.com/k0rdent/kcm/issues/1914) issue:

  ```
  kubectl rollout restart -n kcm-system deploy/kcm-controller-manager
  ```

## Upgrade to v1.2.0

- As part of the KOF 1.2.0 overhaul of metrics collection and representation, we switched from the [victoria-metrics-k8s-stack](https://github.com/VictoriaMetrics/helm-charts/tree/master/charts/victoria-metrics-k8s-stack) metrics and dashboards to [opentelemetry-kube-stack](https://github.com/open-telemetry/opentelemetry-helm-charts/tree/main/charts/opentelemetry-kube-stack) metrics and [kube-prometheus-stack](https://github.com/prometheus-community/helm-charts/tree/main/charts/kube-prometheus-stack) dashboards.
- Some of the previously collected metrics have slightly different labels.
- If consistency of timeseries labeling is important, users are advised to conduct relabeling of the corresponding timeseries in the metric storage by running a retroactive relabeling procedure of their preference.
- A possible reference solution here would be to use [Rules backfilling via vmalert](https://victoriametrics.com/blog/rules-replay/).
- The labels that would require renaming are these:
  - Replace `job="integrations/kubernetes/kubelet"` with `job="kubelet", metrics_path="/metrics"`.
  - Replace `job="integrations/kubernetes/cadvisor"` with `job="kubelet", metrics_path="/metrics/cadvisor"`.
  - Replace `job="prometheus-node-exporter"` with `job="node-exporter"`.

Also:

- To upgrade from `cert-manager-1-16-4` to `cert-manager-v1-16-4` please apply this patch to management cluster:

  ```
  kubectl apply -f - <<EOF
  apiVersion: k0rdent.mirantis.com/v1beta1
  kind: ServiceTemplateChain
  metadata:
    name: patch-cert-manager-v1-16-4-from-1-16-4
    namespace: kcm-system
    annotations:
      helm.sh/resource-policy: keep
  spec:
    supportedTemplates:
      - name: cert-manager-v1-16-4
      - name: cert-manager-1-16-4
        availableUpgrades:
          - name: cert-manager-v1-16-4
  EOF
  ```

______________________________________________________________________

## Upgrade to v1.1.0

- After you `helm upgrade` the `kof-mothership` chart, please run the following:

  ```
  kubectl apply --server-side --force-conflicts \
  -f https://github.com/grafana/grafana-operator/releases/download/v5.18.0/crds.yaml
  ```

- After you get `regional-kubeconfig` file on the [KOF Verification](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-verification/index.md) step, please run the following for each regional cluster:

  ```
  KUBECONFIG=regional-kubeconfig kubectl apply --server-side --force-conflicts \
  -f https://github.com/grafana/grafana-operator/releases/download/v5.18.0/crds.yaml
  ```

- This is noted as required in the [grafana-operator release notes](https://github.com/grafana/grafana-operator/releases/tag/v5.18.0).
