import type { workflowKeys } from "./features";
export type Workflow = { key: typeof workflowKeys[number]; title: string; stages: { name: string; tool: string; description: string }[] };
export const workflows: Workflow[] = [
  {
    "key": "devsecopsWorkflow",
    "title": "DevSecOps Simulator",
    "stages": [
      {
        "name": "Code",
        "tool": "Git",
        "description": "Commit source"
      },
      {
        "name": "Secrets",
        "tool": "Gitleaks",
        "description": "Scan for exposed credentials"
      },
      {
        "name": "SAST",
        "tool": "SonarQube",
        "description": "Analyze source code"
      },
      {
        "name": "SCA",
        "tool": "Dependency-Check, Trivy",
        "description": "Check dependencies for vulnerabilities"
      },
      {
        "name": "DAST",
        "tool": "OWASP ZAP",
        "description": "Test a running staging application"
      },
      {
        "name": "Security Gate",
        "tool": "Jenkins",
        "description": "Evaluate findings against release policy"
      }
    ]
  },
  {
    "key": "dockerWorkflow",
    "title": "Docker Workflow",
    "stages": [
      {
        "name": "Dockerfile",
        "tool": "Dockerfile",
        "description": "Define base image and instructions"
      },
      {
        "name": "Build",
        "tool": "Docker BuildKit",
        "description": "Build image layers"
      },
      {
        "name": "Image",
        "tool": "Trivy",
        "description": "Scan and tag image"
      },
      {
        "name": "Registry",
        "tool": "Docker Registry",
        "description": "Push immutable image"
      },
      {
        "name": "Container",
        "tool": "Docker Engine",
        "description": "Run container with configured ports"
      }
    ]
  },
  {
    "key": "kubernetesWorkflow",
    "title": "Kubernetes Workflow",
    "stages": [
      {
        "name": "Manifest",
        "tool": "kubectl",
        "description": "Declare desired resources"
      },
      {
        "name": "Deployment",
        "tool": "Deployment controller",
        "description": "Reconcile deployment"
      },
      {
        "name": "ReplicaSet",
        "tool": "ReplicaSet controller",
        "description": "Maintain replica count"
      },
      {
        "name": "Pods",
        "tool": "kubelet",
        "description": "Schedule and start containers"
      },
      {
        "name": "Service",
        "tool": "Kubernetes Service",
        "description": "Expose healthy pods"
      },
      {
        "name": "Ingress",
        "tool": "Ingress controller",
        "description": "Route external HTTP traffic"
      }
    ]
  },
  {
    "key": "awsWorkflow",
    "title": "AWS Architecture",
    "stages": [
      {
        "name": "Infrastructure",
        "tool": "IAM, Terraform",
        "description": "Define permissions and resources"
      },
      {
        "name": "Network",
        "tool": "VPC",
        "description": "Configure subnets and routing"
      },
      {
        "name": "Compute",
        "tool": "EC2, ECS",
        "description": "Provision compute"
      },
      {
        "name": "Deploy",
        "tool": "CodeDeploy",
        "description": "Release application"
      },
      {
        "name": "Monitor",
        "tool": "CloudWatch",
        "description": "Inspect metrics and alarms"
      }
    ]
  },
  {
    "key": "terraformWorkflow",
    "title": "Terraform Workflow",
    "stages": [
      {
        "name": "Init",
        "tool": "Terraform init",
        "description": "Initialize providers and backend"
      },
      {
        "name": "Validate",
        "tool": "Terraform validate",
        "description": "Check configuration syntax"
      },
      {
        "name": "Plan",
        "tool": "Terraform plan",
        "description": "Preview infrastructure changes"
      },
      {
        "name": "Approve",
        "tool": "CI approval",
        "description": "Review proposed changes"
      },
      {
        "name": "Apply",
        "tool": "Terraform apply",
        "description": "Apply approved plan"
      }
    ]
  },
  {
    "key": "ansibleWorkflow",
    "title": "Ansible Automation",
    "stages": [
      {
        "name": "Inventory",
        "tool": "Ansible inventory",
        "description": "Identify managed hosts"
      },
      {
        "name": "Playbook",
        "tool": "YAML",
        "description": "Define desired configuration"
      },
      {
        "name": "Tasks",
        "tool": "Ansible modules",
        "description": "Execute ordered tasks"
      },
      {
        "name": "Configure",
        "tool": "SSH",
        "description": "Converge host configuration"
      },
      {
        "name": "Validate",
        "tool": "Ansible check",
        "description": "Verify expected state"
      }
    ]
  },
  {
    "key": "gitopsWorkflow",
    "title": "GitOps Workflow",
    "stages": [
      {
        "name": "Git",
        "tool": "Git",
        "description": "Commit desired manifests"
      },
      {
        "name": "Argo CD",
        "tool": "Argo CD",
        "description": "Detect repository revision"
      },
      {
        "name": "Sync",
        "tool": "Argo CD sync",
        "description": "Reconcile desired state"
      },
      {
        "name": "Kubernetes",
        "tool": "Kubernetes API",
        "description": "Apply resources"
      },
      {
        "name": "Health",
        "tool": "Argo CD health",
        "description": "Check application health"
      }
    ]
  },
  {
    "key": "monitoringWorkflow",
    "title": "Monitoring & Observability",
    "stages": [
      {
        "name": "Metrics",
        "tool": "Prometheus",
        "description": "Collect service metrics"
      },
      {
        "name": "Logs",
        "tool": "Loki",
        "description": "Aggregate structured logs"
      },
      {
        "name": "Traces",
        "tool": "OpenTelemetry",
        "description": "Trace distributed requests"
      },
      {
        "name": "Dashboard",
        "tool": "Grafana",
        "description": "Correlate telemetry"
      },
      {
        "name": "Alerts",
        "tool": "Alertmanager",
        "description": "Notify on actionable conditions"
      }
    ]
  },
  {
    "key": "mlopsWorkflow",
    "title": "MLOps Workflow",
    "stages": [
      {
        "name": "Data",
        "tool": "DVC",
        "description": "Version training data"
      },
      {
        "name": "Training",
        "tool": "Python, PyTorch",
        "description": "Train candidate model"
      },
      {
        "name": "Evaluation",
        "tool": "MLflow",
        "description": "Evaluate quality and bias"
      },
      {
        "name": "Registry",
        "tool": "Model Registry",
        "description": "Register approved model"
      },
      {
        "name": "Deploy",
        "tool": "Kubernetes",
        "description": "Serve versioned model"
      },
      {
        "name": "Monitor",
        "tool": "Prometheus",
        "description": "Monitor drift and performance"
      }
    ]
  },
  {
    "key": "aiopsWorkflow",
    "title": "AIOps Workflow",
    "stages": [
      {
        "name": "Collect",
        "tool": "OpenTelemetry",
        "description": "Collect operational signals"
      },
      {
        "name": "Detect",
        "tool": "Anomaly detection",
        "description": "Detect unusual behavior"
      },
      {
        "name": "Correlate",
        "tool": "Event correlation",
        "description": "Group related events"
      },
      {
        "name": "Diagnose",
        "tool": "Runbook analysis",
        "description": "Suggest likely causes"
      },
      {
        "name": "Remediate",
        "tool": "Ansible",
        "description": "Execute approved remediation and verify"
      }
    ]
  }
];
