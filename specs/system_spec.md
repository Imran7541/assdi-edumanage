# Feature Specification: Core Learning Feedback & QR Attendance System

## Metadata
```yaml
feature: learning_feedback_qr_attendance
version: 1.0.0
owner: Hermes SpecDevCore
roles:
  - student
  - teacher
  - coordinator
  - super_admin
```

## BDD Scenarios

### Scenario 1: Student submits daily class learning feedback within 10-15 seconds
```gherkin
Given a student is enrolled in batch "SBMC-01"
  And class session "CS-101" is completed
When the student opens the feedback form
  And selects understanding rating "4" (80%)
  And toggles "Yes, I Need Teacher's Help"
  And enters optional message "Facebook pixel setup need clarification"
  And clicks "Submit Feedback"
Then the system saves the feedback record in PostgreSQL
  And automatically generates a Help Request with status "Pending" in the teacher's queue
  And confirms submission to the student in under 500ms
```

### Scenario 2: Dynamic QR code attendance validation with proxy prevention
```gherkin
Given teacher initiates attendance for active session "CS-101"
When the system generates a dynamic QR challenge token with 60 seconds validity
  And student scans the QR code from their mobile PWA
Then the system validates token signature, expiry, and student enrollment
  And marks the student attendance status as "Present" with timestamp Asia/Dhaka
  And prevents repeated duplicate check-ins for the same session
```

### Scenario 3: Teacher resolves student help request
```gherkin
Given a pending help request exists for student "S-1002"
When the teacher changes status to "In Progress"
  And enters resolution note "Reviewed pixel setup in 1-on-1 breakout"
  And marks status as "Resolved"
Then the system logs the status event in help_request_events
  And sends an in-app and push notification to the student
```
