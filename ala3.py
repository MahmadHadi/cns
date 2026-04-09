import hmac
import hashlib

def generate_mac(secret_key, message):
    """Generate HMAC-SHA256 for the given message using the secret key."""
    mac = hmac.new(secret_key.encode(), message.encode(), hashlib.sha256)
    return mac.hexdigest()

def verify_mac(secret_key, message, received_mac):
    """Verify the HMAC of the message against the received MAC."""
    expected_mac = generate_mac(secret_key, message)
    return hmac.compare_digest(expected_mac, received_mac)

if __name__ == "__main__":
    SHARED_KEY = "supersecretkey123"
    
    print("=" * 60)
    print("HMAC MESSAGE AUTHENTICATION CODE SIMULATION")
    print("=" * 60)
    
    original_message = "Transfer $1000 to Account 9876543210"
    print("\n[SENDER] Original message:")
    print(f"  {original_message}")
    
    mac_value = generate_mac(SHARED_KEY, original_message)
    print(f"\n[SENDER] Generated MAC (HMAC-SHA256):")
    print(f"  {mac_value}")
    
    print("\n--- Message and MAC transmitted ---")
    
    print("\n[RECEIVER] Received message:")
    print(f"  {original_message}")
    print(f"[RECEIVER] Received MAC: {mac_value}")
    
    is_valid = verify_mac(SHARED_KEY, original_message, mac_value)
    if is_valid:
        print("\n[RECEIVER] VERIFICATION: SUCCESSFUL")
    else:
        print("\n[RECEIVER] VERIFICATION: FAILED")
    
    print("\n" + "-" * 60)
    print("TAMPER DETECTION DEMONSTRATION")
    print("-" * 60)
    
    tampered_message = "Transfer $10000 to Account 9876543210"
    print("\n[ATTACKER] Message tampered to:")
    print(f"  {tampered_message}")
    
    is_valid_tampered = verify_mac(SHARED_KEY, tampered_message, mac_value)
    if is_valid_tampered:
        print("\n[RECEIVER] VERIFICATION: SUCCESSFUL (ERROR - should fail)")
    else:
        print("\n[RECEIVER] VERIFICATION: FAILED")