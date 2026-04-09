import hashlib

def compute_hashes(message):
    sha1_hash = hashlib.sha1(message.encode()).hexdigest()
    sha256_hash = hashlib.sha256(message.encode()).hexdigest()
    sha512_hash = hashlib.sha512(message.encode()).hexdigest()
    return sha1_hash, sha256_hash, sha512_hash

def print_hash_comparison(original_msg, modified_msg):
    print("=" * 80)
    print("ALA2 | HASH ALGORITHM COMPARISON (SHA-1, SHA-256, SHA-512)")
    print("=" * 80)
    
    print("\nOriginal Message:")
    print(f"  {original_msg}")
    sha1_orig, sha256_orig, sha512_orig = compute_hashes(original_msg)
    print(f"\nSHA-1:   {sha1_orig}")
    print(f"SHA-256: {sha256_orig}")
    print(f"SHA-512: {sha512_orig}")
    
    print("\n" + "-" * 80)
    print("Modified Message (single character changed):")
    print(f"  {modified_msg}")
    sha1_mod, sha256_mod, sha512_mod = compute_hashes(modified_msg)
    print(f"\nSHA-1:   {sha1_mod}")
    print(f"SHA-256: {sha256_mod}")
    print(f"SHA-512: {sha512_mod}")
    
    print("\n" + "-" * 80)
    print("Avalanche Effect (difference between hashes):")
    print(f"SHA-1   differs in {sum(1 for a,b in zip(sha1_orig, sha1_mod) if a != b)} out of 40 hex characters")
    print(f"SHA-256 differs in {sum(1 for a,b in zip(sha256_orig, sha256_mod) if a != b)} out of 64 hex characters")
    print(f"SHA-512 differs in {sum(1 for a,b in zip(sha512_orig, sha512_mod) if a != b)} out of 128 hex characters")

if __name__ == "__main__":
    original = "Cryptography and Network Security Assignment"
    modified = "Cryptography and Network Security Assignmenf"  # last character changed from 't' to 'f'
    
    print_hash_comparison(original, modified)
    
    print("\n" + "=" * 80)
    print("IMPORTANCE OF HASHING IN DIGITAL SIGNATURES:")
    print("- Hashing ensures message integrity.")
    print("- The hash is signed instead of the full message for efficiency.")
    print("- Any tampering changes the hash, causing signature verification to fail.")
    print("=" * 80)