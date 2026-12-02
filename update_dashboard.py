import re

with open('apps/web/src/app/admin/dashboard/page.tsx', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Update Lucide imports to include Zap
if 'Zap,' not in code and 'Zap' not in code:
    code = code.replace("Globe\n} from 'lucide-react';", "Globe,\n  Zap\n} from 'lucide-react';")

# 2. Add navMenuItems definition inside AdminDashboard
nav_items_code = '''
  const navMenuItems = [
    { id: 'System Overview', name: isEn ? 'System Overview' : 'System Overview', icon: Home, hasSubmenu: false },
    { id: 'Users & Roles', name: isEn ? 'Users & Roles' : 'Users & Roles', icon: Users, hasSubmenu: true },
    { id: 'Students', name: isEn ? 'Students' : 'Students', icon: Users, hasSubmenu: false },
    { id: 'Teachers', name: isEn ? 'Teachers' : 'Teachers', icon: GraduationCap, hasSubmenu: false },
    { id: 'Courses & Modules', name: isEn ? 'Courses & Modules' : 'Courses & Modules', icon: BookOpen, hasSubmenu: false },
    { id: 'Batches & Enrollments', name: isEn ? 'Batches & Enrollments' : 'Batches & Enrollments', icon: Layers, hasSubmenu: false },
    { id: 'Classes & Sessions', name: isEn ? 'Classes & Sessions' : 'Classes & Sessions', icon: Calendar, hasSubmenu: false },
    { id: 'Attendance', name: isEn ? 'Attendance' : 'Attendance', icon: CheckCircle2, hasSubmenu: false },
    { id: 'Learning Feedback', name: isEn ? 'Learning Feedback' : 'Learning Feedback', icon: MessageSquare, hasSubmenu: false },
    { id: 'Help Requests', name: isEn ? 'Help Requests' : 'Help Requests', icon: HelpCircle, hasSubmenu: false },
    { id: 'Reports & Analytics', name: isEn ? 'Reports & Analytics' : 'Reports & Analytics', icon: BarChart2, hasSubmenu: false },
    { id: 'Announcements', name: isEn ? 'Announcements' : 'Announcements', icon: Megaphone, hasSubmenu: false },
    { id: 'Audit Logs', name: isEn ? 'Audit Logs' : 'Audit Logs', icon: ShieldCheck, hasSubmenu: false },
    { id: 'Settings', name: isEn ? 'Settings' : 'Settings', icon: Settings, hasSubmenu: false },
  ];
'''

if 'const navMenuItems =' not in code:
    code = code.replace("const [notificationMsg, setNotificationMsg] = useState('');",
                        "const [notificationMsg, setNotificationMsg] = useState('');\n" + nav_items_code)

print("Imports and nav items prepped.")
