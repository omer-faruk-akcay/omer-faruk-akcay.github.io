// ============================================================================
// PROJE VERİ DEPOSU (projects.js)
// İleride yeni bir proje veya not eklemek istediğinde HTML/CSS'e dokunmayacaksın.
// Sadece aşağıdaki { ... } bloklarından birini kopyalayıp virgül (,) ile altına ekle.
// ============================================================================

const PROJECTS = [
  {
    id: "python-port-scanner",
    title: "Python TCP Port Tarayıcı",
    summary: "Harici kütüphane kullanmadan Python socket modülü ile hedef sistemdeki açık TCP portlarını tespit eden temel tarama aracı.",
    description: "Ağ temelleri ve güvenlik otomasyonu pratikleri kapsamında geliştirdiğim bu script, Python'ın yerleşik socket modülünü kullanarak yaygın TCP portlarına bağlantı (3-way handshake) dener ve açık olan portları raporlar.",
    tags: ["Python", "Socket", "TCP/IP"],
    githubUrl: "https://github.com/omer-faruk-akcay/python-security-basics",
    featured: true,
    code: `import socket
from datetime import datetime

target = input("Hedef IP veya alan adi (orn. 127.0.0.1): ").strip()
common_ports = [21, 22, 23, 25, 53, 80, 110, 139, 443, 445, 3306, 3389, 8080]

print(f"\\n--- {target} icin tarama baslatildi ({datetime.now().strftime('%H:%M:%S')}) ---")

try:
    target_ip = socket.gethostbyname(target)
    for port in common_ports:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(0.5)
        result = sock.connect_ex((target_ip, port))
        if result == 0:
            print(f"[+] Port {port}: ACIK")
        sock.close()
except socket.gaierror:
    print("Hata: Hedef adres cozumlenemedi.")
except KeyboardInterrupt:
    print("\\nTarama kullanici tarafindan durduruldu.")

print("--- Tarama tamamlandi ---")`
  },
  {
    id: "tryhackme-soc-notes",
    title: "TryHackMe SOC & Nmap Notları",
    summary: "TryHackMe Pre-Security ve SOC Level 1 modüllerinde çıkardığım Nmap parametreleri, Linux komutları ve ağ analiz notları.",
    description: "Savunma odaklı siber güvenlik (Blue Team) öğrenme sürecimde laboratuvar ortamlarında kullandığım Nmap tarama tiplerini, servis/versiyon tespiti komutlarını ve temel ağ protokolü özetlerini düzenli şekilde dokümante ettiğim çalışma deposu.",
    tags: ["TryHackMe", "Nmap", "Linux"],
    githubUrl: "https://github.com/omer-faruk-akcay/tryhackme-soc-notes",
    featured: true,
    code: `# Nmap Temel Tarama Komutları (Lab Özeti)

nmap <hedef>               -> En yaygın 1000 TCP portunu tarar
nmap -sn <ag/24>           -> Ping taraması (sadece aktif cihazları bulur)
nmap -sS <hedef>           -> TCP SYN (stealth) taraması
nmap -sV <hedef>           -> Açık portlardaki servis ve versiyon tespiti
nmap -O <hedef>            -> İşletim sistemi tespiti
nmap -p 22,80,443 <hedef>  -> Belirli portları tarar
nmap -p- <hedef>           -> Tüm 65.535 TCP portunu tarar
nmap -oN cikti.txt <hedef> -> Sonucu metin dosyasına kaydeder`
  }
];