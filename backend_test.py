#!/usr/bin/env python3
"""
DualShell Simulator Backend API Tests
Tests all backend endpoints for the dual-screen shell simulator
"""
import requests
import sys
from datetime import datetime

class DualShellAPITester:
    def __init__(self, base_url="https://rgds-system.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.session_id = None

    def run_test(self, name, method, endpoint, expected_status, data=None, min_items=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                try:
                    resp_json = response.json()
                    # Check minimum items if specified
                    if min_items and isinstance(resp_json, list):
                        if len(resp_json) < min_items:
                            print(f"❌ Failed - Expected at least {min_items} items, got {len(resp_json)}")
                            return False, resp_json
                    self.tests_passed += 1
                    print(f"✅ Passed - Status: {response.status_code}")
                    if isinstance(resp_json, list):
                        print(f"   Returned {len(resp_json)} items")
                    elif isinstance(resp_json, dict) and 'id' in resp_json:
                        print(f"   ID: {resp_json.get('id')}")
                    return True, resp_json
                except:
                    self.tests_passed += 1
                    print(f"✅ Passed - Status: {response.status_code}")
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    print(f"   Response: {response.text[:200]}")
                except:
                    pass
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root(self):
        """Test root endpoint"""
        success, response = self.run_test(
            "Root endpoint",
            "GET",
            "api/",
            200
        )
        return success

    def test_apps(self):
        """Test apps endpoint - should return at least 12 apps"""
        success, response = self.run_test(
            "List apps (≥12 expected)",
            "GET",
            "api/apps",
            200,
            min_items=12
        )
        return success

    def test_games(self):
        """Test games endpoint - should return at least 8 games"""
        success, response = self.run_test(
            "List games (≥8 expected)",
            "GET",
            "api/games",
            200,
            min_items=8
        )
        return success

    def test_preferences_get(self):
        """Test get preferences"""
        success, response = self.run_test(
            "Get preferences",
            "GET",
            "api/preferences",
            200
        )
        if success and response:
            expected_keys = ['id', 'default_orientation', 'default_mode', 'keyboard_enabled', 'aero_intensity']
            for key in expected_keys:
                if key not in response:
                    print(f"   ⚠️  Missing key: {key}")
        return success

    def test_preferences_update(self):
        """Test update preferences"""
        success, response = self.run_test(
            "Update preferences",
            "POST",
            "api/preferences",
            200,
            data={"aero_intensity": 90, "default_mode": "game"}
        )
        if success and response:
            if response.get('aero_intensity') == 90 and response.get('default_mode') == 'game':
                print("   ✓ Preferences updated correctly")
            else:
                print("   ⚠️  Preferences may not have updated correctly")
        return success

    def test_create_session(self):
        """Test create session"""
        timestamp = datetime.now().strftime('%H%M%S')
        success, response = self.run_test(
            "Create session",
            "POST",
            "api/sessions",
            200,
            data={
                "name": f"Test Session {timestamp}",
                "mode": "linux",
                "orientation": "book",
                "lid_state": "open",
                "notes": "Test notes"
            }
        )
        if success and response and 'id' in response:
            self.session_id = response['id']
            print(f"   ✓ Session created with ID: {self.session_id}")
        return success

    def test_list_sessions(self):
        """Test list sessions"""
        success, response = self.run_test(
            "List sessions",
            "GET",
            "api/sessions",
            200
        )
        if success and isinstance(response, list):
            if self.session_id:
                found = any(s.get('id') == self.session_id for s in response)
                if found:
                    print(f"   ✓ Found created session in list")
                else:
                    print(f"   ⚠️  Created session not found in list")
        return success

    def test_get_session(self):
        """Test get specific session"""
        if not self.session_id:
            print("   ⚠️  Skipping - no session ID available")
            return True
        
        success, response = self.run_test(
            "Get session by ID",
            "GET",
            f"api/sessions/{self.session_id}",
            200
        )
        if success and response:
            if response.get('id') == self.session_id:
                print(f"   ✓ Retrieved correct session")
            else:
                print(f"   ⚠️  Session ID mismatch")
        return success

    def test_update_session(self):
        """Test update session"""
        if not self.session_id:
            print("   ⚠️  Skipping - no session ID available")
            return True
        
        success, response = self.run_test(
            "Update session",
            "PUT",
            f"api/sessions/{self.session_id}",
            200,
            data={"mode": "focus", "notes": "Updated notes"}
        )
        if success and response:
            if response.get('mode') == 'focus':
                print(f"   ✓ Session updated correctly")
            else:
                print(f"   ⚠️  Session may not have updated correctly")
        return success

    def test_delete_session(self):
        """Test delete session"""
        if not self.session_id:
            print("   ⚠️  Skipping - no session ID available")
            return True
        
        success, response = self.run_test(
            "Delete session",
            "DELETE",
            f"api/sessions/{self.session_id}",
            200
        )
        if success:
            print(f"   ✓ Session deleted")
        return success

def main():
    print("=" * 60)
    print("DualShell Simulator Backend API Tests")
    print("=" * 60)
    
    tester = DualShellAPITester()
    
    # Run all tests in sequence
    tests = [
        tester.test_root,
        tester.test_apps,
        tester.test_games,
        tester.test_preferences_get,
        tester.test_preferences_update,
        tester.test_create_session,
        tester.test_list_sessions,
        tester.test_get_session,
        tester.test_update_session,
        tester.test_delete_session,
    ]
    
    for test in tests:
        test()
    
    # Print summary
    print("\n" + "=" * 60)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    print("=" * 60)
    
    if tester.tests_passed == tester.tests_run:
        print("✅ All backend tests passed!")
        return 0
    else:
        print(f"❌ {tester.tests_run - tester.tests_passed} test(s) failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())
