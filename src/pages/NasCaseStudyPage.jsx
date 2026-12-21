import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  CodeCard,
  ProjectActions,
  ProjectBreadcrumb,
  ProjectPager,
  SectionHeading,
  SpecGrid,
} from '../components/ProjectChrome';
import { NasTopologyDiagram } from '../components/ArchDiagrams';

const ISSUES = [
  ['RAID Array Missing on Reboot', 'UUID scan entries were not persisted in /etc/mdadm/mdadm.conf and initramfs had not been regenerated after array creation. Fixed via mdadm --detail --scan + update-initramfs -u.'],
  ['Sub-Gigabit SMB Transfers', 'Default Samba settings throttled cross-platform Windows/macOS transfers. Enforcing SMB3 strictly with TCP_NODELAY and 128 KB send/receive buffers resolved the bottleneck.'],
  ['Thermal Throttling Past 80°C', 'Heavy sustained writes pushed the Pi 4 CPU above 80°C on passive sinks alone. Adding active fan cooling plus periodic vcgencmd temperature checks stabilized thermals.'],
  ['Permission Denied on Shares', 'Inconsistent UID/GID ownership prevented remote writes. Standardized pi:pi ownership (0755 dirs, 0644 files) with matching smbpasswd authentication.'],
  ['DHCP IP Drift', 'Router lease changes broke mounted network drives. Configured static IP addressing in /etc/dhcpcd.conf and verified LAN health checks.'],
];

export default function NasCaseStudyPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <article className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <ProjectBreadcrumb
            index="04"
            category="Robotics & Hardware"
            year="2025"
            status="Completed"
          />

          <header className="space-y-5 mb-10">
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05] text-[var(--fg)]">
              Raspberry Pi 4 RAID 1 NAS Server
            </h1>
            <p className="text-base sm:text-xl text-[var(--fg-secondary)] leading-relaxed max-w-3xl">
              A self-hosted Network Attached Storage build running dual 2TB WD Red drives in mirrored RAID 1 on a Raspberry Pi 4 (8GB) — tuned for SMB3 cross-platform LAN sharing, hardened with UFW and Fail2ban, actively cooled, and backed up daily via rsync.
            </p>
            <ProjectActions />
          </header>

          <figure className="border border-[var(--border)] bg-[var(--bg-elevated)] mb-12 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=680&fit=crop"
              alt="Raspberry Pi 4 board hardware"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-2.5 border-t border-[var(--border)] font-mono-tech text-[11px] text-[var(--fg-secondary)]">
              FIG. 01 — Raspberry Pi 4 (8GB) compute node with Gigabit Ethernet, dual-drive RAID 1 mirroring, and active cooling.
            </figcaption>
          </figure>

          <section className="mb-16">
            <SectionHeading num="01" title="Build Specifications" />
            <SpecGrid
              items={[
                ['Compute Node', 'Raspberry Pi 4 (8GB)', 'Raspberry Pi OS (Debian)'],
                ['Storage Array', '2× 2TB WD Red', 'mdadm RAID 1 mirror (/dev/md0)'],
                ['Filesystem', 'ext4', 'Persistent fstab mount /mnt/nas'],
                ['File Sharing', 'Samba (SMB3)', 'Win / macOS / Linux LAN'],
                ['Security', 'UFW + Fail2ban', 'SSH keys · Minimal open ports'],
                ['Automation', 'Cron + Python', 'Daily 02:00 rsync + thermal check'],
              ]}
            />
          </section>

          <section className="mb-16">
            <SectionHeading
              num="02"
              title="Storage, Service &amp; Security Topology"
              subtitle="Redundant RAID 1 block mirroring feeds an ext4 mount exposed solely through authenticated SMB3 shares and key-only SSH behind UFW."
            />
            <NasTopologyDiagram />
          </section>

          <section className="mb-16 space-y-6">
            <SectionHeading
              num="03"
              title="Complete Setup &amp; Configuration Reference"
              subtitle="Copy-ready configuration blocks covering array provisioning, boot persistence, SMB3 socket tuning, firewall hardening, and automated daily snapshots."
            />

            <CodeCard
              title="1 · RAID 1 Creation, ext4 Format &amp; Boot Persistence"
              file="shell · mdadm"
              code={`sudo apt update && sudo apt upgrade -y
sudo apt install -y mdadm

# Build mirrored RAID 1 array across two partitions
sudo mdadm --create --verbose /dev/md0 --level=1 --raid-devices=2 /dev/sda1 /dev/sdb1
sudo mkfs.ext4 /dev/md0

# Mount persistently across reboots
sudo mkdir -p /mnt/nas
echo '/dev/md0 /mnt/nas ext4 defaults,nofail 0 2' | sudo tee -a /etc/fstab

# Persist UUID scan + regenerate initramfs
sudo mdadm --detail --scan | sudo tee -a /etc/mdadm/mdadm.conf
sudo update-initramfs -u`}
            />

            <CodeCard
              title="2 · Tuned Samba Configuration (SMB3 Only)"
              file="/etc/samba/smb.conf"
              code={`[global]
   workgroup = WORKGROUP
   server string = Raspberry Pi NAS
   netbios name = RASPINAS
   security = user
   map to guest = bad user

   # Performance tuning for Gigabit LAN
   socket options = TCP_NODELAY IPTOS_LOWDELAY SO_RCVBUF=131072 SO_SNDBUF=131072
   read raw = yes
   write raw = yes
   max xmit = 65535
   min protocol = SMB3
   max protocol = SMB3

[documents]
   path = /mnt/nas/documents
   browseable = yes
   read only = no
   guest ok = no
   create mask = 0644
   directory mask = 0755
   valid users = pi

[backups]
   path = /mnt/nas/backups
   create mask = 0600
   directory mask = 0700
   valid users = pi`}
            />

            <CodeCard
              title="3 · Firewall Lockdown, Fail2ban &amp; Scheduled rsync"
              file="shell · ufw / crontab"
              code={`sudo ufw allow ssh
sudo ufw allow samba
sudo ufw enable
sudo apt install -y fail2ban && sudo systemctl enable fail2ban

# Daily 2am incremental snapshots (crontab -e)
0 2 * * * rsync -av --delete /mnt/nas/documents/ /mnt/nas/backups/documents/
0 2 * * * rsync -av --delete /mnt/nas/media/ /mnt/nas/backups/media/`}
            />

            <CodeCard
              title="4 · Quick Thermal &amp; RAID Health Check"
              file="shell · monitoring"
              code={`# Check CPU temperature against thermal throttle threshold
vcgencmd measure_temp

# Verify mirror state [UU] (both drives active and synced)
sudo mdadm --detail /dev/md0`}
            />
          </section>

          <section>
            <SectionHeading
              num="04"
              title="Troubleshooting Matrix"
              subtitle="Real failure modes hit during setup and the exact fixes used to stabilize 24/7 operation."
            />
            <div className="border border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--bg-elevated)]">
              {ISSUES.map(([title, desc], idx) => (
                <div key={title} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-5 items-start">
                  <div className="md:col-span-4">
                    <div className="font-mono-tech text-[10px] mb-1" style={{ color: 'var(--accent)' }}>
                      ISSUE 0{idx + 1}
                    </div>
                    <h3 className="font-display font-bold text-base text-[var(--fg)]">{title}</h3>
                  </div>
                  <p className="md:col-span-8 text-sm text-[var(--fg-secondary)] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <ProjectPager currentId="raspberry-pi-nas" />
        </article>
      </main>

      <Footer />
    </div>
  );
}
