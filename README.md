<div align="center">

<img src="assets/hero.svg" alt="AMISEF, telecom security engineering. A live 5G network: packets flow into a 5G core protected by a post-quantum shield, AI agents scan it, and an attack is blocked." width="100%"/>

<br/>

### Hi, I'm AMISEF.

I build the parts of a mobile network that have to be right:<br/>
**the 5G core, the cryptography that protects it, and the AI agents that help run and defend it.**

<sub>Computer engineering student · Network and telecom security · Tehran</sub>

<img src="assets/divider.svg" alt="" width="100%"/>

</div>

<img src="assets/terminal.svg" alt="Terminal: whoami prints amisef, telecom security engineer and computer engineering student. focus.txt lists 5G core in Rust, post-quantum 5G, secure infrastructure and AI agents. Agent status shows observer, defender and orchestrator online." width="100%"/>

## What I build

<img src="assets/capabilities.svg" alt="Four focus areas. 5G core rebuilt in Rust. Post-quantum 5G security. Secure telecom infrastructure with TIC and the Ministry of ICT. AI agents and workflows for 5G operations, threat defense and trading." width="100%"/>

## Where I work

I design and build platforms, architecture and secure infrastructure for telecom network security across Iran, working with the **Telecommunication Infrastructure Company (TIC)** and the **Ministry of Information and Communications Technology (MICT)**.

My focus is the layer where network engineering meets security. I want the core of the network to be safe by construction instead of patched afterwards: memory-safe code, quantum-resistant cryptography, and automation that can act fast without acting alone.

## Inside a secure 5G core

<img src="assets/architecture.svg" alt="Diagram of a 5G core. A phone connects through a gNB to the AMF. Core functions AMF, SMF, NRF, PCF, NWDAF, AUSF, UDM, SEPP and UDR share a service-based bus inside a post-quantum boundary. User traffic goes from the gNB through the UPF to the data network. Observer, defender and orchestrator agents watch and control the core, and an attack from the data network is blocked at the boundary." width="100%"/>

<sub>A 5G core is a set of small network functions talking over a service-based bus. I write those functions in Rust, wrap their links in post-quantum cryptography, and put AI agents on top that observe the network and act only through approved, audited controls.</sub>

## Featured projects

<table>
<tr>
<td width="50%" valign="top">

### 📡 [5G Core Telecom Network](https://github.com/AMISEF/5G-Core-Telecom-Network)

`Rust` · `3GPP Rel-17` · `AGPL-3.0`

A memory-safe 5G core ported from Open5GS, covering NRF, NAS, PFCP, GTP-U, Milenage and 5G AKA. It forbids `unsafe` code, treats every input as hostile, and checks its cryptography against 3GPP test vectors.

</td>
<td width="50%" valign="top">

### 🔐 [Safe Massage](https://github.com/AMISEF/Safe-Massage)

`Go` · `ML-KEM-768` · `ML-DSA-65` · `Apache-2.0`

A hybrid post-quantum messaging protocol with a web messenger on top. Sessions start with X25519 + ML-KEM-768 key exchange signed by Ed25519 + ML-DSA-65, then run a Double Ratchet for forward secrecy. The browser runs the same Go engine as WebAssembly, so keys and decryption never leave the device and the server only relays ciphertext.

</td>
</tr>
</table>

## Tech stack

<img src="assets/stack.svg" alt="Tech stack. Languages: Rust and Python. Telecom and security: 5G core, 3GPP Rel-17, Open5GS, NAS and NGAP, PFCP and GTP-U, 5G AKA and Milenage, post-quantum cryptography, mTLS and TLS 1.3. AI and platforms: AI agents, LLM workflows, React, Node.js, FastAPI, Caddy, Docker, Linux." width="100%"/>

## Get in touch

Happy to talk about 5G core networks, post-quantum security, telecom infrastructure and AI agents for network operations.

<div align="center">
<a href="https://t.me/AMISEF_STUDIO"><img src="assets/btn-telegram.svg" alt="Telegram: @AMISEF_STUDIO" height="56"/></a>
&nbsp;
<a href="https://www.linkedin.com/in/amisef"><img src="assets/btn-linkedin.svg" alt="LinkedIn: in/amisef" height="56"/></a>
&nbsp;
<a href="mailto:amisef.studio@gmail.com"><img src="assets/btn-email.svg" alt="Email: amisef.studio@gmail.com" height="56"/></a>
<br/><br/>
<img src="assets/footer.svg" alt="Secure by design · AMISEF" width="100%"/>
</div>
