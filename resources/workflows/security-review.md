# Comprehensive Security Review

Multi-stage security assessment with specialized agents

## Multi-Agent Workflow

This workflow coordinates **3 specialized agents** using **sequential** coordination:

1. **security-auditor**
2. **incident-responder**
3. **risk-manager**

## Ready-to-Use Workflow Prompt

Copy and customize this prompt for your specific needs:

---

I need a comprehensive security review of my system. Please coordinate these security specialists:

**Stage 1: Security Audit** (security-auditor)
- Perform vulnerability assessment and penetration testing
- Review code for security flaws and best practices
- Analyze authentication and authorization mechanisms
- Check for OWASP Top 10 vulnerabilities

**Stage 2: Incident Response Planning** (incident-responder)
- Develop incident response procedures
- Create security monitoring and alerting systems
- Design breach notification and recovery processes
- Set up security logging and forensics capabilities

**Stage 3: Risk Management** (risk-manager)
- Assess business risk and compliance requirements
- Create security policies and procedures
- Design employee security training programs
- Establish ongoing security governance framework

**System Details:**
- Application type: [Web, mobile, API, etc.]
- Technology stack: [Languages, frameworks, infrastructure]
- Sensitive data: [PII, financial, health records, etc.]
- Compliance needs: [GDPR, HIPAA, SOX, PCI-DSS, etc.]
- Current security measures: [Existing protections]

Please use coordinate_team with sequential coordination for thorough security review.

---

## How to Execute

This workflow template will automatically coordinate multiple agents:

1. **Customize the workflow prompt** above with your specific requirements
2. **Copy the customized prompt**
3. **Paste it in your conversation** - Claude will automatically use `coordinate_team`
4. **Monitor progress** as each agent completes their phase
5. **Provide feedback** and additional context as needed

## Workflow Details

**Coordination Type:** `sequential`  
**Tool Used:** `coordinate_team`  
**Agents Involved:** 3 specialists

The workflow will execute step-by-step with each agent building on the previous work.

---
*This is a workflow template resource. Customize the prompt above and use it in your conversation to start the multi-agent workflow.*
