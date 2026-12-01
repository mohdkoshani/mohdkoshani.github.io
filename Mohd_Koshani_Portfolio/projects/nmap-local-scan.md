# Nmap Localhost Service Scan

**Area:** Personal learning lab  
**Tool:** Nmap  
**Target:** `127.0.0.1` only

### Objective
Practice using Nmap to identify listening ports and attempt service-version detection on a computer you own or are authorized to test.

### Command
```bash
nmap -sV 127.0.0.1
```

### Review
- Whether the local host is reported as up
- Which TCP ports are reported open
- Service names and version information, when detected
- Whether each listening service is necessary and appropriately secured

### Safety
Only scan systems you own or have explicit permission to test. This example is restricted to the local loopback address.

### Add after running
Record your operating system, Nmap version, date, actual output, interpretation, and what you learned. Never present sample results as your own scan.
