# Grafana in KOF

Note

Grafana installation and automatic configuration are now disabled in KOF by default. Please check the [Using KOF without Grafana](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-using/index.md) and [Grafana in KOF](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-grafana/index.md) guides.

Explore the [Using KOF](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-using/index.md) guide showing how to use KOF without Grafana.

## Install and enable Grafana

If you want to install Grafana manually and enable its support in KOF, apply the next steps:

- If you're using `kof-operators` chart version 1.5.0 or less, run:

  ```
  kubectl apply --server-side --force-conflicts -f \
  https://github.com/grafana/grafana-operator/releases/download/v5.18.0/crds.yaml
  ```

  This is required because `helm upgrade -i` does not install immutable CRDs when a dependency is enabled in an already installed chart. KOF 1.6.0 uses [auto-upgradable CRDs](https://github.com/grafana/grafana-operator/pull/2192).

- Add to the `kof-values.yaml` file:

  ```
  kof-operators:
    values:
      grafana-operator:
        enabled: true
  kof-mothership:
    values:
      grafana:
        enabled: true
  ```

- Apply `kof-values.yaml` to the [Management Cluster](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-install/#management-cluster):

  ```
  helm upgrade -i --reset-values \
    --create-namespace -n kof kof \
    -f kof-values.yaml \
    oci://ghcr.io/k0rdent/kof/charts/kof \
    --version 1.10.0
  ```

  Please use helm v3 [for now](https://github.com/k0rdent/kof/issues/1121).

- Install Grafana manually, for example:

  ```
  kubectl apply -f - <<EOF
  apiVersion: grafana.integreatly.org/v1beta1
  kind: Grafana
  metadata:
    name: grafana-vm
    namespace: kof
    labels:
      dashboards: grafana
  spec:
    version: 10.4.18-security-01
    disableDefaultAdminSecret: true
    persistentVolumeClaim:
      spec:
        accessModes:
          - ReadWriteOnce
        resources:
          requests:
            storage: 200Mi
        # storageClassName: openebs-hostpath
    deployment:
      spec:
        template:
          spec:
            securityContext:
              fsGroup: 472
            volumes:
              - name: grafana-data
                persistentVolumeClaim:
                  claimName: grafana-vm-pvc
            containers:
              - name: grafana
                env:
                  - name: GF_SECURITY_ADMIN_USER
                    valueFrom:
                      secretKeyRef:
                        key: GF_SECURITY_ADMIN_USER
                        name: grafana-admin-credentials
                  - name: GF_SECURITY_ADMIN_PASSWORD
                    valueFrom:
                      secretKeyRef:
                        key: GF_SECURITY_ADMIN_PASSWORD
                        name: grafana-admin-credentials
                  - name: GF_INSTALL_PLUGINS
                    value: "victoriametrics-logs-datasource 0.21.0,victoriametrics-metrics-datasource 0.19.4"
  EOF
  ```

- You may optionally add features like `dex` and `ingress` from [this example](https://github.com/k0rdent/kof/blob/v1.10.0/charts/kof-mothership/templates/grafana/grafana.yaml).

- Wait for Grafana installation to complete successfully:

  ```
  kubectl wait grafana -n kof grafana-vm \
    --for='jsonpath={.status.stage}=complete' \
    --for='jsonpath={.status.stageStatus}=success' \
    --timeout=5m
  ```

- Get access to Grafana:

  ```
  kubectl get secret -n kof grafana-admin-credentials -o yaml | yq '{
    "user": .data.GF_SECURITY_ADMIN_USER | @base64d,
    "pass": .data.GF_SECURITY_ADMIN_PASSWORD | @base64d
  }'

  kubectl port-forward -n kof svc/grafana-vm-service 3000:3000
  ```

- Login to <http://127.0.0.1:3000/dashboards> with the username/password printed above.

- Check the [Dashboards - Cluster Monitoring - Kubernetes / Views / Global](http://127.0.0.1:3000/d/k8s_views_global/kubernetes-views-global), it should show all clusters you collect metrics from.

## Cluster Overview

From here you can get an overview of the cluster, including:

- Health metrics
- Resource utilization
- Performance trends
- Cost analysis

## Logging Interface

The logging interface will also be available, including:

- Real-time log streaming
- Full-text search
- Log aggregation
- Alert correlation

\[

\](https://d334iv9pn3108y.cloudfront.net/kof/victoria-logs-dashboard--2025-03-11.mp4)

## Traces

You can view and analyze traces through Grafana Explore:

1. Open Grafana in your browser.
1. Navigate to "Explore" (compass icon in the left sidebar).
1. Select the "Jaeger" type datasource from the dropdown at the top (not "VictoriaTraces").
1. Use the query builder to search for traces by service name, operation, tags, or trace ID.

## Dashboard Categories

KOF ships with dashboards across:

- Infrastructure: Provides infrastructure-related metrics, such as kube clusters, nodes, API server, networking, storage, or GPU.
- Applications: Provides metrics for applications, such as VictoriaMetrics, VictoriaLogs, Jaeger and OpenCost.
- Service Mesh: Provides metrics for service mesh, such as Istio control-plane and traffic.
- Platform: Provides metrics for the platform itself, including KCM, Cluster API, and Sveltos.

## Dashboard Lifecycle (GitOps Workflow)

All dashboards are managed as code to keep environments consistent. To add or change a dashboard, follow these steps:

**Add a new dashboard**

1. Create a YAML file under `charts/kof-dashboards/files/dashboards/` with the new dashboard definition.
1. Commit and push the change to Git.
1. Your CI/CD pipeline applies the Helm chart to the target cluster.

**Update an existing dashboard**

1. Edit the corresponding YAML file.
1. Commit and push changes.
1. CI/CD will roll out the update automatically.

**Delete a dashboard**

1. Remove the YAML file.
1. Commit and push changes.
1. CI/CD pipeline removes the dashboard from Grafana.

Warning

Avoid editing dashboards directly in the Grafana UI. Changes will be overwritten by the next Helm release.

## Single Sign-On

Port forwarding, as described above, is a quick solution.

Single Single-On provides better experience. If you want to enable it, please apply this advanced guide: [Dex SSO for Grafana](https://github.com/k0rdent/kof/blob/main/docs/dex-sso.md).

See also [Multi-tenancy in KOF: Usage Examples](https://docs.k0rdent.io/v1.13.0/admin/kof/kof-multi-tenancy/#usage-examples) for additional Dex SSO examples.

## Uninstall Grafana

If you have Grafana [installed manually](#install-and-enable-grafana), and now you want to uninstall it, run:

```
kubectl delete --wait grafana -n kof grafana-vm
```
