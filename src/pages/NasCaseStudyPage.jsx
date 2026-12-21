import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CODE_BLOCKS = [
  {
    id: 'raid',
    title: 'RAID 1 Creation & Persistent Mount',
    file: 'shell · mdadm',
    code: `sudo apt install -y mdadm
sudo mdadm --create --verbose /dev/md0 --level=1 --raid-devices=2 /dev/sda1 /dev/sdb1
sudo mkfs.ext4 /dev/md0
sudo mkdir -p /mnt/nas
echo '/dev/md0 /mnt/nas ext4 defaults,nofail 0 2' | sudo tee -a /etc/fstab
sudo mdadm --detail --scan | sudo tee -a /etc/mdadm/mdadm.conf
sudo update-initramfs -u`,
  },
  {
    id: 'samba',
    title: 'Tuned Samba Configuration (SMB3)',
    file: '/etc/samba/smb.conf',
    code: `[global]
   workgroup = WORKGROUP
   netbios name = RASPINAS
   security = user
   socket options = TCP_NODELAY IPTOS_LOWDELAY SO_RCVBUF=131072 SO_SNDBUF=131072
   min protocol = SMB3
   max protocol = SMB3

[documents]
   path = /mnt/nas/documents
   browseable = yes
   read only = no
   valid users = pi`,
  },
  {
    id: 'security',
    title: 'Firewall & Automated rsync Backup',
    file: 'shell · ufw / cron',
    code: `sudo ufw allow ssh
sudo ufw allow samba
sudo ufw enable
sudo apt install -y fail2ban && sudo systemctl enable fail2ban

# Daily 2am backup job (crontab -e)
0 2 * * * rsync -av --delete /mnt/nas/documents/ /mnt/nas/backups/documents/`,
  },
];

function CopyCodeCard({ block }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (_) {}
  };

  return (
    <div className="border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
      <div className="px-4 py-2.5 border-b border-[var(--border)] flex items-center justify-between gap-3">
        <div>
          <span className="font-display font-semibold text-sm text-[var(--fg)]">{block.title}</span>
          <span className="ml-3 font-mono-tech text-[10px] text-[var(--fg-muted)]">{block.file}</span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 px-2 py-1 border border-[var(--border)] font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--fg-secondary)] hover:text-[var(--fg)]"
        >
          {copied ? <Check size={11} style={{ color: 'var(--accent)' }} /> : <Copy size={11} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto font-mono-tech text-xs leading-relaxed text-[var(--fg-secondary)] bg-[var(--bg)]">
        <code>{block.code}</code>
      </pre>
    </div>
  );
}

export default function NasCaseStudyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors mb-10"
          >
            <ArrowLeft size={13} />
            Back to Portfolio
          </Link>

          <div className="space-y-4 mb-10">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--fg-muted)] flex items-center gap-3">
              <span style={{ color: 'var(--accent)' }}>CASE STUDY</span>
              <span>·</span>
              <span>LINUX / STORAGE</span>
              <span>·</span>
              <span>2025</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.06] text-[var(--fg)]">
              Raspberry Pi 4 RAID 1 NAS Server
            </h1>
            <p className="text-base sm:text-lg text-[var(--fg-secondary)] leading-relaxed">
              A self-hosted Network Attached Storage build using a Raspberry Pi 4 (8GB), dual 2TB WD Red drives in RAID 1, tuned SMB3 file sharing, active cooling, and automated backup scripts.
            </p>
          </div>

          <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] mb-12 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=680&fit=crop"
              alt="Raspberry Pi board hardware setup"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-2.5 border-t border-[var(--border)] font-mono-tech text-[11px] text-[var(--fg-secondary)]">
              RASPBERRY PI 4 (8GB) · DUAL 2TB WD RED · RAID 1 (mdadm) · GIGABIT ETHERNET
            </figcaption>
          </figure>

          <section className="mb-14">
            <h2 className="font-display text-2xl font-bold tracking-tight mb-5">
              Build Specs
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[var(--border)]">
              {[
                ['Hardware', 'Pi 4 (8GB)'],
                ['Array', '2× 2TB RAID 1'],
                ['Protocol', 'SMB3 / SSH'],
                ['Cooling', 'Heatsink + Fan'],
              ].map(([k, v]) => (
                <div key={k} className="p-4 border-r border-b border-[var(--border)] bg-[var(--bg-elevated)]">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">{k}</div>
                  <div className="font-mono-tech text-sm text-[var(--fg)] mt-1">{v}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-14 space-y-5">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Configuration Reference
            </h2>
            {CODE_BLOCKS.map((b) => (
              <CopyCodeCard key={b.id} block={b} />
            ))}
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Key Issues Solved
            </h2>
            <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
              {[
                ['RAID Boot Mounting', 'Added persistent UUID scan entries to /etc/mdadm/mdadm.conf and regenerated initramfs so the array mounts cleanly after reboots.'],
                ['Thermal Throttling', 'Sustained transfers pushed the CPU over 80°C on passive cooling; adding active airflow and Python temperature checks stabilized thermals.'],
                ['LAN Throughput', 'Switching strictly to SMB3 with tuned socket buffers eliminated Windows/macOS transfer bottlenecks.'],
              ].map(([title, desc]) => (
                <div key={title} className="py-5">
                  <h3 className="font-display font-bold text-lg text-[var(--fg)]">{title}</h3>
                  <p className="mt-1.5 text-sm text-[var(--fg-secondary)] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
