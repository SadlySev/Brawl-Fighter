## https://github.com/SadlySev/Brawl-Fighter.gitfile:///data/user/0/com.foxdebug.acodefree/files/public/Brawl-Fighter/Readme.md

### push an existing repository from the command line
```bash
git remote add origin https://github.com/SadlySev/Brawl-Fighter.git
git branch -M main
git push -u origin main
```
# Git Authentication in Acode (Quick Guide)

GitHub does not accept account passwords for Git operations. Use **SSH keys** (recommended) or a **Personal Access Token (PAT)** so you can push without typing credentials every time.

---

### apk add openssh
### use ssh -T git@github.com to test if your key work

## Option 1: SSH Key (Best & Permanent)
Generates a key file on your device so Git authenticates automatically.

### 1. Generate the Key
Run in Acode terminal and press **Enter** through all prompts:
```bash
ssh-keygen -t ed25519 -C "you@example.com"
```

### 2. Copy Your Public Key
```bash
cat ~/.ssh/id_ed25519.pub
```
Copy the entire output starting with `ssh-ed25519`.

### 3. Add to GitHub
1. Open GitHub in your browser: **Settings > SSH and GPG keys > New SSH key**.
2. Paste the key and save.

### 4. Switch Repo to SSH & Test
Inside your project folder:
```bash
git remote set-url origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push
```

---

## Option 2: Personal Access Token (HTTPS)
If you prefer `https://` URLs, generate a token on GitHub (**Settings > Developer settings > Personal access tokens**) with `repo` / **Contents: Read and write** permission, then choose how Git remembers it:

### A. `cache` (Temporary in Memory — Safer)
Saves your token in RAM for **15 minutes** (cleared when timeout ends or Acode closes).
```bash
git config --global credential.helper cache
```
*Optional custom timeout (e.g., 1 hour = `3600` seconds):*
```bash
git config --global credential.helper "cache --timeout=3600"
```
*Clear cached token immediately:*
```bash
git credential-cache exit
```

### B. `store` (Permanent on Disk — Convenient)
Saves your token permanently in `~/.git-credentials` (plain text) so you only enter it once.
```bash
git config --global credential.helper store
```

### First Push (Both `cache` & `store`)
Run `git push`, enter your **GitHub username**, and paste your **Personal Access Token** when asked for a password.

---

## Quick Comparison

| Method | Where Saved | Prompts Again? | Best For |
| :--- | :--- | :--- | :--- |
| **SSH Key** | `~/.ssh/` key pair | Never | Permanent, secure setup |
| **`cache`** | RAM (Memory) | After timeout / restart | Shared devices or short sessions |
| **`store`** | `~/.git-credentials` | Never | Personal device using HTTPS |