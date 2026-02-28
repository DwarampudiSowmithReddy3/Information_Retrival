"""
Quick test script to verify Flask app is working
"""
import requests
import time
import sys

def test_flask_app():
    """Test if Flask app is running and responding"""
    url = "http://127.0.0.1:5000"
    
    print("Testing Flask app...")
    print(f"Trying to connect to: {url}")
    
    try:
        response = requests.get(url, timeout=5)
        if response.status_code == 200:
            print("✅ SUCCESS! Flask app is running correctly!")
            print(f"Response status: {response.status_code}")
            return True
        else:
            print(f"❌ ERROR: Got status code {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ ERROR: Cannot connect to Flask app")
        print("Make sure the app is running: python app.py")
        return False
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return False

if __name__ == "__main__":
    print("=" * 50)
    print("Flask App Tester")
    print("=" * 50)
    print()
    
    # Check if requests library is installed
    try:
        import requests
    except ImportError:
        print("Installing requests library...")
        import subprocess
        subprocess.check_call([sys.executable, "-m", "pip", "install", "requests"])
        import requests
    
    test_flask_app()
    print()
    print("If test passed, open http://localhost:5000 in your browser")

