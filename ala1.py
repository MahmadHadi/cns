from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes

# Generate RSA key pair (private and public keys)
private_key = rsa.generate_private_key(
    public_exponent=65537,
    key_size=2048
)
public_key = private_key.public_key()

print("=" * 50)
print("DIGITAL SIGNATURE SYSTEM (RSA + SHA-256)")
print("=" * 50)
print("\n[1] Key pair generated successfully.\n")

# Message to be signed
message = b"Hello, this is my assignment for Cryptography and Network Security."
print(f"Original message: {message.decode()}")

# Sign the message using the private key
signature = private_key.sign(
    message,
    padding.PSS(
        mgf=padding.MGF1(hashes.SHA256()),
        salt_length=padding.PSS.MAX_LENGTH
    ),
    hashes.SHA256()
)
print(f"\n[2] Signature (hex): {signature.hex()[:60]}... (truncated)")

# Verify the signature using the public key
try:
    public_key.verify(
        signature,
        message,
        padding.PSS(
            mgf=padding.MGF1(hashes.SHA256()),
            salt_length=padding.PSS.MAX_LENGTH
        ),
        hashes.SHA256()
    )
    print("\n[3] Signature Verification: SUCCESSFUL")
    print("    The message is authentic and has not been tampered with.")
except Exception as e:
    print("\n[3] Signature Verification: FAILED")

# Demonstrate tamper detection
tampered_message = b"Hello, this is my assignment for Cryptography and Network Security (modified)."
try:
    public_key.verify(
        signature,
        tampered_message,
        padding.PSS(
            mgf=padding.MGF1(hashes.SHA256()),
            salt_length=padding.PSS.MAX_LENGTH
        ),
        hashes.SHA256()
    )
    print("\n[4] Verification with TAMPERED message: SUCCESSFUL (should not happen)")
except:
    print("\n[4] Verification with TAMPERED message: FAILED (Correctly detected tampering)")