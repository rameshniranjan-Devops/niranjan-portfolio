export const skills = [
 {name:'Linux',symbol:'🐧',color:'#facc15',group:'Systems',description:'Linux administration, Bash scripting, services, permissions and troubleshooting.'},
 {name:'Git',symbol:'◆',color:'#ff6b59',group:'Version Control',description:'GitLab, branching models, merge requests, release branches and conflict resolution.'},
 {name:'Jenkins',symbol:'⚙',color:'#f87171',group:'CI/CD',description:'Groovy pipelines, Windows/Linux agents, builds, automated deployment and approvals.'},
 {name:'Docker',symbol:'🐳',color:'#38bdf8',group:'Containers',description:'Dockerfiles, images, Compose, networking and container lifecycle.'},
 {name:'Kubernetes',symbol:'☸',color:'#818cf8',group:'Containers',description:'Pods, deployments, services, kubeadm, Calico and cluster troubleshooting.'},
 {name:'AWS',symbol:'☁',color:'#fbbf24',group:'Cloud',description:'EC2, VPC, IAM, S3, EBS and CloudWatch (lab and learning experience).'},
 {name:'SonarQube',symbol:'◉',color:'#22d3ee',group:'Security',description:'Code analysis, quality gates and continuous code-quality checks.'},
 {name:'Trivy',symbol:'⬡',color:'#2dd4bf',group:'Security',description:'Filesystem, repository, container-image and SBOM vulnerability scans.'},
 {name:'Gitleaks',symbol:'⚿',color:'#e879f9',group:'Security',description:'Secrets scanning in repositories and CI pipelines.'},
 {name:'OWASP Dependency-Check',symbol:'⬟',color:'#60a5fa',group:'Security',description:'Software dependency vulnerability detection in Jenkins.'},
 {name:'Ansible',symbol:'Ⓐ',color:'#fb7185',group:'Automation',description:'Configuration automation and repeatable operational runbooks.'},
 {name:'Liquibase',symbol:'▰',color:'#38bdf8',group:'Database',description:'Versioned Oracle database changes and automated SQL deployment.'},
 {name:'Oracle / WebLogic',symbol:'◈',color:'#fb923c',group:'Database',description:'Oracle database migrations, Forms compilation and WebLogic deployments.'},
 {name:'JFrog / Nexus',symbol:'⬢',color:'#a3e635',group:'CI/CD',description:'Artifact storage, package publishing and release traceability.'}
] as const;
export const projects = [
 {title:'Secure Jenkins CI/CD Pipeline',tag:'DevSecOps',description:'Integrated SonarQube, Gitleaks, OWASP Dependency-Check and Trivy into a multi-stage build and deployment workflow.',tools:['Jenkins','Groovy','SonarQube','Trivy','Gitleaks','OWASP']},
 {title:'Oracle Forms Modernization',tag:'Migration',description:'Supported Oracle database 12c → 19c and Oracle Forms 11g → 12c → 14c migration activities, compilation and deployments.',tools:['Oracle','Forms 14c','WebLogic','Windows BAT','SQL*Plus']},
 {title:'Git Release Automation',tag:'Release Engineering',description:'Streamlined release branches, source-control migration workflows, change detection and artifact packaging.',tools:['Git','GitLab','Python','Jenkins','JFrog']},
 {title:'Database Deployment Automation',tag:'Database DevOps',description:'Implemented repeatable, version-controlled Oracle schema updates and deployment logs.',tools:['Liquibase','Oracle','SQL*Plus','Jenkins']},
 {title:'Container & Kubernetes Labs',tag:'Infrastructure',description:'Hands-on Docker containerization and Kubernetes cluster setup, networking and troubleshooting.',tools:['Docker','Kubernetes','Linux','Calico']}
];
export const highlights = [{value:'4+',label:'Years in DevOps'},{value:'CI/CD',label:'Pipeline automation'},{value:'12c → 19c',label:'Oracle migration'},{value:'DevSecOps',label:'Security integrated'}];
