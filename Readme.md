## https://github.com/SadlySev/Brawl-Fighter.git
# If you want push change, you will need to pull request!!!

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


## Quick Comparison

| Method | Where Saved | Prompts Again? | Best For |
| :--- | :--- | :--- | :--- |
| **SSH Key** | `~/.ssh/` key pair | Never | Permanent, secure setup |
| **`cache`** | RAM (Memory) | After timeout / restart | Shared devices or short sessions |
| **`store`** | `~/.git-credentials` | Never | Personal device using HTTPS |