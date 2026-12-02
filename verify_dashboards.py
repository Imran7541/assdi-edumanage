import os
import sys
from playwright.sync_api import sync_playwright

SCREENSHOT_DIR = "/home/emran/Documents/ASSDI/screenshots"
os.makedirs(SCREENSHOT_DIR, exist_ok=True)

def verify_all():
    results = {}
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # ==========================================
        # 1. ADMIN DASHBOARD
        # ==========================================
        print("\n--- Verifying Admin Dashboard ---")
        context_mobile = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True)
        page = context_mobile.new_page()
        page.goto("http://localhost:3002/admin/dashboard", wait_until="networkidle")
        page.wait_for_timeout(1000)

        # Header check
        header_el = page.locator("header")
        header_box = header_el.bounding_box()
        logout_btn = page.locator("header button[title*='লগআউট'], header button[title*='Logout'], header button:has(svg.lucide-log-out)").first
        logout_visible = logout_btn.is_visible()
        page.screenshot(path=f"{SCREENSHOT_DIR}/admin_mobile_header.png", clip=header_box if header_box else None)

        # Badges check
        done_badge = page.locator("text='সম্পন্ন'").first.is_visible()
        alerts_badge = page.locator("text='২টি জরুরি'").first.is_visible()
        formats_badge = page.locator("text='৯টি ফরম্যাট'").first.is_visible()
        daily_att = page.locator("text='দৈনিক হাজিরা'").first.is_visible()
        daily_prog = page.locator("text='দৈনিক শিখন অগ্রগতি'").first.is_visible()

        # Reports section screenshot
        reports_section = page.locator("section:has-text('রিপোর্ট ও এক্সপোর্ট'), div:has-text('রিপোর্ট ও এক্সপোর্ট')").last
        if reports_section.is_visible():
            page.screenshot(path=f"{SCREENSHOT_DIR}/admin_mobile_reports.png")

        page.screenshot(path=f"{SCREENSHOT_DIR}/admin_mobile_full.png", full_page=True)

        # Desktop
        context_desk = browser.new_context(viewport={"width": 1280, "height": 900})
        page_desk = context_desk.new_page()
        page_desk.goto("http://localhost:3002/admin/dashboard", wait_until="networkidle")
        page_desk.screenshot(path=f"{SCREENSHOT_DIR}/admin_desktop_full.png", full_page=True)

        results["admin"] = {
            "logout_visible": logout_visible,
            "done_badge": done_badge,
            "alerts_badge": alerts_badge,
            "formats_badge": formats_badge,
            "daily_att": daily_att,
            "daily_prog": daily_prog
        }
        print("Admin results:", results["admin"])

        # ==========================================
        # 2. COORDINATOR DASHBOARD
        # ==========================================
        print("\n--- Verifying Coordinator Dashboard ---")
        page = context_mobile.new_page()
        page.goto("http://localhost:3002/coordinator/dashboard", wait_until="networkidle")
        page.wait_for_timeout(1000)

        coord_header = page.locator("header")
        coord_header_box = coord_header.bounding_box()
        page.screenshot(path=f"{SCREENSHOT_DIR}/coordinator_mobile_header.png", clip=coord_header_box if coord_header_box else None)
        page.screenshot(path=f"{SCREENSHOT_DIR}/coordinator_mobile_overview.png", full_page=True)

        # Click HelpRequests tab
        # Find button with text 'সহায়তা' or 'Help' or Help Requests
        help_tab_btn = page.locator("button:has-text('সহায়তা কিউ'), button:has-text('সহায়তা কিউ'), button:has-text('সহায়তা'), button:has-text('সহায়তা')").first
        if not help_tab_btn.is_visible():
            # Check bottom nav or sidebar
            help_tab_btn = page.locator("text='সহায়তা কিউ'").first
        
        # In coordinator page, let's see available tabs:
        print("Clicking Coordinator HelpRequests...")
        # Mobile bottom nav or tab bar or click on activeMenu
        page.evaluate("() => { const btns = Array.from(document.querySelectorAll('button')); const b = btns.find(x => x.textContent.includes('সহায়তা') || x.textContent.includes('Help')); if (b) b.click(); }")
        page.wait_for_timeout(1000)

        # Check Help Queue elements
        help_title = page.locator("text='সহায়তা কিউ ও এসএলএ ট্র্যাকার'").first.is_visible()
        filter_all = page.locator("button:has-text('সকল')").first.is_visible()
        filter_pending = page.locator("button:has-text('পেন্ডিং')").first.is_visible()
        filter_in_prog = page.locator("button:has-text('চলমান')").first.is_visible()
        filter_resolved = page.locator("button:has-text('সমাধানকৃত')").first.is_visible()
        sla_tag = page.locator("text='এসএলএ: < ৩০ মি.'").first.is_visible()

        page.screenshot(path=f"{SCREENSHOT_DIR}/coordinator_mobile_help_queue.png", full_page=True)

        page_desk = context_desk.new_page()
        page_desk.goto("http://localhost:3002/coordinator/dashboard", wait_until="networkidle")
        page_desk.screenshot(path=f"{SCREENSHOT_DIR}/coordinator_desktop_full.png", full_page=True)

        results["coordinator"] = {
            "help_title": help_title,
            "filter_all": filter_all,
            "filter_pending": filter_pending,
            "filter_in_prog": filter_in_prog,
            "filter_resolved": filter_resolved,
            "sla_tag": sla_tag
        }
        print("Coordinator results:", results["coordinator"])

        # ==========================================
        # 3. OBSERVER DASHBOARD
        # ==========================================
        print("\n--- Verifying Observer Dashboard ---")
        page = context_mobile.new_page()
        page.goto("http://localhost:3002/observer/dashboard", wait_until="networkidle")
        page.wait_for_timeout(1000)

        obs_header = page.locator("header")
        obs_header_box = obs_header.bounding_box()
        page.screenshot(path=f"{SCREENSHOT_DIR}/observer_mobile_header.png", clip=obs_header_box if obs_header_box else None)

        # Click HelpRequests on Observer
        page.evaluate("() => { const btns = Array.from(document.querySelectorAll('button')); const b = btns.find(x => x.textContent.includes('সহায়তা') || x.textContent.includes('Help')); if (b) b.click(); }")
        page.wait_for_timeout(1000)

        obs_help_title = page.locator("text='সহায়তা কিউ ও এসএলএ ট্র্যাকার'").first.is_visible()
        obs_filter_resolved = page.locator("button:has-text('সমাধানকৃত')").first.is_visible()
        page.screenshot(path=f"{SCREENSHOT_DIR}/observer_mobile_help_queue.png", full_page=True)

        page_desk = context_desk.new_page()
        page_desk.goto("http://localhost:3002/observer/dashboard", wait_until="networkidle")
        page_desk.screenshot(path=f"{SCREENSHOT_DIR}/observer_desktop_full.png", full_page=True)

        results["observer"] = {
            "obs_help_title": obs_help_title,
            "obs_filter_resolved": obs_filter_resolved
        }
        print("Observer results:", results["observer"])

        # ==========================================
        # 4. STUDENT DASHBOARD
        # ==========================================
        print("\n--- Verifying Student Dashboard ---")
        page = context_mobile.new_page()
        page.goto("http://localhost:3002/student/dashboard", wait_until="networkidle")
        page.wait_for_timeout(1000)

        student_header = page.locator("header")
        student_header_box = student_header.bounding_box()
        page.screenshot(path=f"{SCREENSHOT_DIR}/student_mobile_header.png", clip=student_header_box if student_header_box else None)
        page.screenshot(path=f"{SCREENSHOT_DIR}/student_mobile_full.png", full_page=True)

        page_desk = context_desk.new_page()
        page_desk.goto("http://localhost:3002/student/dashboard", wait_until="networkidle")
        page_desk.screenshot(path=f"{SCREENSHOT_DIR}/student_desktop_full.png", full_page=True)

        results["student"] = {"status": "ok"}
        print("Student results:", results["student"])

        # ==========================================
        # 5. TEACHER DASHBOARD
        # ==========================================
        print("\n--- Verifying Teacher Dashboard ---")
        page = context_mobile.new_page()
        page.goto("http://localhost:3002/teacher/dashboard", wait_until="networkidle")
        page.wait_for_timeout(1000)
        page.screenshot(path=f"{SCREENSHOT_DIR}/teacher_mobile_full.png", full_page=True)

        page_desk = context_desk.new_page()
        page_desk.goto("http://localhost:3002/teacher/dashboard", wait_until="networkidle")
        page_desk.screenshot(path=f"{SCREENSHOT_DIR}/teacher_desktop_full.png", full_page=True)

        results["teacher"] = {"status": "ok"}
        print("Teacher results:", results["teacher"])

        browser.close()

if __name__ == "__main__":
    verify_all()
