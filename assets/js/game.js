// ==========================================
// SCENE: MAIN MENU 
// ==========================================
class SceneMainMenu extends Phaser.Scene {
    constructor() { super('SceneMainMenu'); }

    create() {
        this.add.rectangle(0, 0, 800, 400, 0x2c3e50).setOrigin(0, 0);

        this.add.text(400, 100, "PERJALANAN KAMPUS\n(EPISODE 1: DEMO)", { font: 'bold 36px Arial', fill: '#f39c12', align: 'center' }).setOrigin(0.5);

        let btnStart = this.add.text(400, 220, "► START GAME", { font: 'bold 24px Arial', fill: '#ffffff' }).setOrigin(0.5).setInteractive();
        let btnAbout = this.add.text(400, 280, "ABOUT", { font: 'bold 20px Arial', fill: '#bdc3c7' }).setOrigin(0.5).setInteractive();

        this.add.text(400, 370, "© 2024 Caprakcom Studios", { font: '14px Arial', fill: '#7f8c8d' }).setOrigin(0.5);

        btnStart.on('pointerover', () => btnStart.setStyle({ fill: '#f1c40f' }));
        btnStart.on('pointerout', () => btnStart.setStyle({ fill: '#ffffff' }));
        btnStart.on('pointerdown', () => {
            this.cameras.main.fade(800, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('SceneIntro');
            });
        });

        btnAbout.on('pointerover', () => btnAbout.setStyle({ fill: '#ffffff' }));
        btnAbout.on('pointerout', () => btnAbout.setStyle({ fill: '#bdc3c7' }));
        btnAbout.on('pointerdown', () => {
            this.scene.start('SceneAbout');
        });
    }
}

// ==========================================
// SCENE: ABOUT 
// ==========================================
class SceneAbout extends Phaser.Scene {
    constructor() { super('SceneAbout'); }

    create() {
        this.add.rectangle(0, 0, 800, 400, 0x34495e).setOrigin(0, 0);
        this.add.text(400, 60, "ABOUT THE DEVELOPERS", { font: 'bold 28px Arial', fill: '#f39c12' }).setOrigin(0.5);

        let teksKredit = "Dikembangkan oleh:\n\nHaikal Luthfianino Balukia\nMoh. Revan Eka Permana\nRaidan Arya Pradana";
        this.add.text(400, 180, teksKredit, { font: '20px Arial', fill: '#ffffff', align: 'center', lineSpacing: 10 }).setOrigin(0.5);

        let btnBack = this.add.text(400, 330, "◄ KEMBALI", { font: 'bold 20px Arial', fill: '#bdc3c7' }).setOrigin(0.5).setInteractive();

        btnBack.on('pointerover', () => btnBack.setStyle({ fill: '#ffffff' }));
        btnBack.on('pointerout', () => btnBack.setStyle({ fill: '#bdc3c7' }));
        btnBack.on('pointerdown', () => {
            this.scene.start('SceneMainMenu');
        });
    }
}

// ==========================================
// SCENE: MENU PAUSE 
// ==========================================
class ScenePause extends Phaser.Scene {
    constructor() { super('ScenePause'); }

    init(data) { this.sceneAsal = data.sceneAsal; }

    create() {
        this.scene.bringToTop();
        this.add.rectangle(400, 200, 800, 400, 0x000000, 0.8);
        this.add.text(400, 100, "PAUSED", { font: 'bold 40px Arial', fill: '#ffffff' }).setOrigin(0.5);

        let btnLanjut = this.add.text(400, 200, "Lanjutkan", { font: 'bold 24px Arial', fill: '#2ecc71' }).setOrigin(0.5).setInteractive();
        let btnMenu = this.add.text(400, 270, "Kembali ke Menu Awal", { font: 'bold 24px Arial', fill: '#e74c3c' }).setOrigin(0.5).setInteractive();

        btnLanjut.on('pointerover', () => btnLanjut.setStyle({ fill: '#ffffff' }));
        btnLanjut.on('pointerout', () => btnLanjut.setStyle({ fill: '#2ecc71' }));
        btnMenu.on('pointerover', () => btnMenu.setStyle({ fill: '#ffffff' }));
        btnMenu.on('pointerout', () => btnMenu.setStyle({ fill: '#e74c3c' }));

        btnLanjut.on('pointerdown', () => {
            this.scene.resume(this.sceneAsal); 
            this.scene.stop(); 
        });

        btnMenu.on('pointerdown', () => {
            btnLanjut.disableInteractive();
            btnMenu.disableInteractive();
            this.cameras.main.fade(800, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.stop(this.sceneAsal); 
                this.scene.start('SceneMainMenu'); 
            });
        });
    }
}

// ==========================================
// SCENE 0: INTRO 
// ==========================================
class SceneIntro extends Phaser.Scene {
    constructor() { super('SceneIntro'); }

    init() {
        this.teksIndex = 0;
        this.isTyping = false; 
        this.timerKetik = null; 
    }

    preload() {
        this.load.image('intro_bg', 'assets/scene/gagal_snbp.png'); 
    }

    create() {
        this.add.image(400, 200, 'intro_bg'); 
        
        this.listNarasi = [
            { nama: "Saya", teks: "Tahun ini, aku sudah memberikan segalanya..." },
            { nama: "Saya", teks: "Tapi hasilnya merah." },
            { nama: "Saya", teks: "Rasanya dunia runtuh begitu saja." },
            { nama: "Saya", teks: "Bagaimanapun juga tidak boleh terpuruk, harus tetap semangat!" }
        ];

        this.add.rectangle(400, 330, 700, 110, 0x000000, 0.8);
        this.namaDialog = this.add.text(60, 285, "", { font: 'bold 22px Arial', fill: '#f39c12' });
        this.teksDialog = this.add.text(60, 315, "", { font: '18px Arial', fill: '#ffffff', wordWrap: { width: 650 } });
        this.teksLanjut = this.add.text(740, 365, "Klik untuk melanjutkan ►", { font: 'italic 14px Arial', fill: '#aaaaaa' }).setOrigin(1, 0);
        this.tweens.add({ targets: this.teksLanjut, alpha: 0.2, duration: 800, yoyo: true, repeat: -1 });

        this.ketikTeks(this.listNarasi[0]);

        this.input.on('pointerdown', () => {
            if (this.isTyping) {
                if (this.timerKetik) {
                    this.timerKetik.destroy(); 
                    this.timerKetik = null;
                }
                this.teksDialog.setText(this.listNarasi[this.teksIndex].teks); 
                this.isTyping = false;
                return; 
            }

            this.teksIndex++;
            if (this.teksIndex < this.listNarasi.length) {
                this.ketikTeks(this.listNarasi[this.teksIndex]);
            } else {
                this.scene.start('ScenePengumuman'); 
            }
        });

        // --- KONTROL KEYBOARD (Desktop): Spasi/Enter untuk melanjutkan dialog ---
        this.input.keyboard.on('keydown-SPACE', () => this.input.emit('pointerdown'));
        this.input.keyboard.on('keydown-ENTER', () => this.input.emit('pointerdown'));
    }

    ketikTeks(dataNarasi) {
        if (this.timerKetik) this.timerKetik.destroy();
        this.isTyping = true;
        this.namaDialog.setText(dataNarasi.nama); 
        this.teksDialog.setText(""); 
        
        let i = 0;
        let kalimat = dataNarasi.teks;

        this.timerKetik = this.time.addEvent({
            delay: 40, 
            callback: () => {
                this.teksDialog.text += kalimat[i];
                i++;
                if (i === kalimat.length) {
                    this.isTyping = false;
                    this.timerKetik = null;
                }
            },
            repeat: kalimat.length - 1
        });
    }
}

// ==========================================
// SCENE 0.5: PENGUMUMAN & PERCABANGAN
// ==========================================
class ScenePengumuman extends Phaser.Scene {
    constructor() { super('ScenePengumuman'); }

    preload() {
        this.load.spritesheet('player_santai', 'assets/player/player_santai.png', { frameWidth: 288, frameHeight: 289 });
        this.load.image('bg_kamar', 'assets/scene/kamar_1213.png'); 
    }

    create() {
        this.moveLeft = false;
        this.moveRight = false;
        this.isChoosing = false; 
        
        this.worldWidth = 1213; 
        
        let bg = this.add.image(0, 0, 'bg_kamar').setOrigin(0, 0);
        bg.setDisplaySize(this.worldWidth, 400);

        let lantai = this.add.rectangle(this.worldWidth / 2, 400, this.worldWidth, 20, 0x000000, 0);
        this.physics.add.existing(lantai, true);

        this.player = this.physics.add.sprite(200, 340, 'player_santai', 1);
        this.player.body.setCollideWorldBounds(true); 
        this.physics.add.collider(this.player, lantai); 
        this.player.setScale(0.6); 
        this.player.setFlipX(false); 

        if (!this.anims.exists('walk_santai')) {
            this.anims.create({
                key: 'walk_santai',
                frames: this.anims.generateFrameNumbers('player_santai', { start: 0, end: 2 }),
                frameRate: 5, 
                repeat: -1
            });
        }

        this.hintText = this.add.text(0, 0, '[ A ] Cek Laptop', { 
            font: 'bold 16px Arial', fill: '#ffffff', backgroundColor: '#e74c3c', padding: { x: 6, y: 4 } 
        }).setOrigin(0.5, 1).setVisible(false).setDepth(100);
        this.tweens.add({ targets: this.hintText, y: '-=5', duration: 500, yoyo: true, repeat: -1 });

        // --- UI KONTROL ---
        let btnLeft = this.add.rectangle(80, 320, 70, 70, 0xbdc3c7, 0.6).setInteractive().setScrollFactor(0);
        let btnRight = this.add.rectangle(180, 320, 70, 70, 0xbdc3c7, 0.6).setInteractive().setScrollFactor(0);
        this.add.text(70, 305, '<', { font: 'bold 30px Arial', fill: '#000' }).setScrollFactor(0);
        this.add.text(170, 305, '>', { font: 'bold 30px Arial', fill: '#000' }).setScrollFactor(0);
        let btnInteract = this.add.rectangle(720, 320, 70, 70, 0x9b59b6, 0.8).setInteractive().setScrollFactor(0);
        this.add.text(705, 305, 'A', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);

        let btnPause = this.add.text(40, 40, '⏸️', { font: '30px Arial' }).setOrigin(0.5).setInteractive().setScrollFactor(0).setDepth(100);
        this.input.keyboard.on('keydown-ESC', () => btnPause.emit('pointerdown'));
        btnPause.on('pointerdown', () => {
            this.scene.pause(); 
            this.scene.launch('ScenePause', { sceneAsal: this.scene.key });
        });

        // --- MENU PILIHAN ---
        this.choiceGroup = this.add.group();
        let bgChoice = this.add.rectangle(400, 200, 800, 400, 0x000000, 0.7).setScrollFactor(0).setDepth(200);
        let txtJudul = this.add.text(400, 100, "Apa yang harus aku lakukan sekarang?", { font: 'bold 24px Arial', fill: '#ffffff' }).setOrigin(0.5).setScrollFactor(0).setDepth(200);
        
        let btnSNBT = this.add.rectangle(400, 180, 300, 50, 0x2980b9, 1).setInteractive().setScrollFactor(0).setDepth(200);
        let txtSNBT = this.add.text(400, 180, "Coba Jalur SNBT", { font: 'bold 20px Arial', fill: '#ffffff' }).setOrigin(0.5).setScrollFactor(0).setDepth(200);
        
        let btnUNSAP = this.add.rectangle(400, 260, 300, 50, 0x27ae60, 1).setInteractive().setScrollFactor(0).setDepth(200);
        let txtUNSAP = this.add.text(400, 260, "Langsung Daftar ke UNSAP", { font: 'bold 20px Arial', fill: '#ffffff' }).setOrigin(0.5).setScrollFactor(0).setDepth(200);

        this.choiceGroup.addMultiple([bgChoice, txtJudul, btnSNBT, txtSNBT, btnUNSAP, txtUNSAP]);
        this.choiceGroup.setVisible(false);

        btnSNBT.on('pointerdown', () => {
            if (!this.isChoosing) return; 
            this.cameras.main.fade(800, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('SceneVNSNBT'); 
            });
        });

        btnUNSAP.on('pointerdown', () => {
            if (!this.isChoosing) return; 
            this.cameras.main.fade(800, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                // Arahkan ke SceneRumah dengan status DAFTAR_UNSAP
                this.scene.start('SceneRumah', { jalur: 'DAFTAR_UNSAP' }); 
            });
        });


        btnLeft.on('pointerdown', () => this.moveLeft = true);
        btnLeft.on('pointerup', () => this.moveLeft = false);
        btnLeft.on('pointerout', () => this.moveLeft = false); 
        btnRight.on('pointerdown', () => this.moveRight = true);
        btnRight.on('pointerup', () => this.moveRight = false);
        btnRight.on('pointerout', () => this.moveRight = false);

        // --- KONTROL KEYBOARD (Desktop): WASD / Panah + Spasi untuk interaksi ---
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keysWASD = this.input.keyboard.addKeys('W,A,S,D');
        this.input.keyboard.on('keydown-SPACE', () => btnInteract.emit('pointerdown'));

        btnInteract.on('pointerdown', () => {
            if (this.isChoosing) return; 

            if (this.player.x > 850) {
                this.isChoosing = true;
                this.player.body.setVelocityX(0); 
                this.player.anims.stop(); 
                this.player.setTexture('player_santai', 1);
                this.hintText.setVisible(false);
                this.choiceGroup.setVisible(true);
            }
        });

        this.physics.world.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setRoundPixels(true);
        this.cameras.main.fadeIn(800, 0, 0, 0); 
    }

    update() {

        if (this.isChoosing) return; 

        if (this.player.x > 850) {
            this.hintText.setVisible(true);
            this.hintText.setPosition(this.player.x, this.player.y - 100);
        } else {
            this.hintText.setVisible(false); 
        }

        if (this.moveLeft || this.cursors.left.isDown || this.keysWASD.A.isDown) {
            this.player.body.setVelocityX(-150); 
            this.player.setFlipX(true);
        } else if (this.moveRight || this.cursors.right.isDown || this.keysWASD.D.isDown) {
            this.player.body.setVelocityX(150);
            this.player.setFlipX(false);
        } else {
            this.player.body.setVelocityX(0);
        }

        let currentSpeed = Math.abs(Math.round(this.player.body.velocity.x));
        if (currentSpeed > 0) {
            this.player.anims.play('walk_santai', true); 
        } else {
            this.player.anims.stop(); 
            this.player.setTexture('player_santai', 1); 
        }
    }
}

// ==========================================
// SCENE: VISUAL NOVEL SNBT (BAD ENDING)
// ==========================================
class SceneVNSNBT extends Phaser.Scene {
    constructor() { super('SceneVNSNBT'); }

    preload() {
        this.load.image('bg_snbt_2', 'assets/scene/gagal_snbt.jpg'); 
    }

    create() {
        this.dialogueIndex = 0;
        this.isEnding = false; 
        this.isIntro = true; // Tambahkan status intro

        this.bgWarna = this.add.rectangle(0, 0, 800, 400, 0x000000).setOrigin(0, 0);
        this.bgGambar = this.add.image(0, 0, 'bg_snbt_2').setOrigin(0, 0).setDisplaySize(800, 400);
        this.bgGambar.setVisible(false);

        // Naskah disesuaikan (kalimat pertama dipindah ke teks intro)
        this.storyLines = [
            { bg: 1, nama: "Saya", teks: "Aku membuka halamannya dengan tangan gemetar. Berharap kali ini keajaiban datang." },
            { bg: 2, nama: "Sistem", teks: "MOHON MAAF, ANDA DINYATAKAN TIDAK LULUS." }, 
            { bg: 2, nama: "Saya", teks: "Gagal lagi... Untuk kedua kalinya." },
            { bg: 2, nama: "Saya", teks: "Mungkin jalur ini memang bukan rezekiku. Aku harus ikhlas." }
        ];

        this.uiGroup = this.add.group();
        let bgDialog = this.add.rectangle(400, 330, 700, 110, 0x000000, 0.8);
        this.namaText = this.add.text(60, 285, "", { font: 'bold 22px Arial', fill: '#f39c12' });
        this.teksDialog = this.add.text(60, 315, "", { font: '18px Arial', fill: '#ffffff', wordWrap: { width: 650 } });
        this.continueText = this.add.text(740, 365, "Klik layar untuk lanjut ►", { font: 'italic 14px Arial', fill: '#aaaaaa' }).setOrigin(1, 0);
        
        this.uiGroup.addMultiple([bgDialog, this.namaText, this.teksDialog, this.continueText]);
        this.tweens.add({ targets: this.continueText, alpha: 0.2, duration: 800, yoyo: true, repeat: -1 });
        this.uiGroup.setVisible(false); // Sembunyikan dialog box di awal

        // --- TEKS INTRO (Muncul sebelum dialog) ---
        let introText = this.add.text(400, 200, "Akhirnya, hari pengumuman SNBT pun tiba...", { 
            font: 'italic 20px Arial', fill: '#ffffff' 
        }).setOrigin(0.5).setAlpha(0);

        this.tweens.add({
            targets: introText,
            alpha: 1,
            duration: 1500, // Teks muncul perlahan
            onComplete: () => {
                this.time.delayedCall(2000, () => {
                    this.tweens.add({
                        targets: introText,
                        alpha: 0,
                        duration: 1000, // Teks memudar
                        onComplete: () => {
                            this.isIntro = false; // Intro selesai
                            this.uiGroup.setVisible(true); // Munculkan dialog box
                            this.updateDialogue();
                        }
                    });
                });
            }
        });

        let pesanMotivasi = "Tidak semua pintu yang tertutup berarti jalan buntu.\nKadang, takdir hanya mengarahkanmu ke pintu lain\nyang lebih tepat untukmu.";
        this.teksAkhir = this.add.text(400, 200, pesanMotivasi, { 
            font: 'italic 20px Arial', fill: '#ffffff', align: 'center', lineSpacing: 10 
        }).setOrigin(0.5).setAlpha(0); 

        this.input.on('pointerdown', () => {
            // Abaikan klik jika masih proses intro atau sedang ending
            if (this.isEnding || this.isIntro) return; 
            
            this.dialogueIndex++;
            if (this.dialogueIndex < this.storyLines.length) {
                this.updateDialogue();
            } else {
                this.mulaiEnding();
            }
        });

        // --- KONTROL KEYBOARD (Desktop): Spasi/Enter untuk melanjutkan dialog ---
        this.input.keyboard.on('keydown-SPACE', () => this.input.emit('pointerdown'));
        this.input.keyboard.on('keydown-ENTER', () => this.input.emit('pointerdown'));

        this.cameras.main.fadeIn(800, 0, 0, 0);
    }

    updateDialogue() {
        let konten = this.storyLines[this.dialogueIndex];
        if (konten.bg === 1) {
            this.bgWarna.setVisible(true);
            this.bgGambar.setVisible(false);
        } else if (konten.bg === 2) {
            this.bgWarna.setVisible(false);
            this.bgGambar.setVisible(true);
        }
        this.namaText.setText(konten.nama);
        this.teksDialog.setText(konten.teks);
    }

    mulaiEnding() {
        this.isEnding = true;
        this.uiGroup.setVisible(false);

        this.tweens.add({
            targets: [this.bgWarna, this.bgGambar], 
            alpha: 0.2, 
            duration: 1000,
            onComplete: () => {
                this.tweens.add({
                    targets: this.teksAkhir,
                    alpha: 1, 
                    duration: 1500,
                    onComplete: () => {
                        this.time.delayedCall(5000, () => {
                            this.cameras.main.fade(1000, 0, 0, 0);
                            this.cameras.main.once('camerafadeoutcomplete', () => {
                                this.scene.start('SceneMainMenu'); 
                            });
                        });
                    }
                });
            }
        });
    }
}

// ==========================================
// SCENE 0.7: TRANSISI WAKTU / NARASI (FRAME BY FRAME)
// ==========================================
class SceneTransisi extends Phaser.Scene {
    constructor() { super('SceneTransisi'); }

    init(data) {
        this.jalurPilihan = data.jalur; 
    }

    create() {
        this.cameras.main.setBackgroundColor('#000000'); 

        let narasiList = [];
        
        if (this.jalurPilihan === 'SNBT') {
            narasiList = [
                "Berbulan-bulan aku begadang mengulang materi...\nNamun penolakan itu datang untuk kedua kalinya.",
                "Aku sudah berjuang, tidak ada yang perlu disesali.\nMari kita tatap masa depan."
            ];
        } else if (this.jalurPilihan === 'UNSAP') {
            narasiList = [
                "Pilihan yang realistis.\nAku sudah bisa menerima kenyataan ini.",
                "Beberapa bulan kemudian...",
                "Aku menjalani hari-hari kuliahku dengan penuh semangat."
            ];
        }

        this.tampilkanNarasi(narasiList, 0);
    }

    tampilkanNarasi(list, index) {
        if (index >= list.length) {
            this.cameras.main.fade(1000, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                this.scene.start('SceneRumah', { jalur: this.jalurPilihan }); 
            });
            return;
        }

        let teksTengah = this.add.text(400, 200, list[index], { 
            font: 'italic 20px Arial', fill: '#ffffff', align: 'center', wordWrap: { width: 600 }, lineSpacing: 10
        }).setOrigin(0.5);
        teksTengah.setAlpha(0);

        this.tweens.add({
            targets: teksTengah,
            alpha: 1,
            duration: 1500, 
            onComplete: () => {
                this.time.delayedCall(2500, () => { 
                    this.tweens.add({
                        targets: teksTengah,
                        alpha: 0,
                        duration: 1000, 
                        onComplete: () => {
                            teksTengah.destroy(); 
                            this.tampilkanNarasi(list, index + 1); 
                        }
                    });
                });
            }
        });
    }
}

// ==========================================
// SCENE 1: RUMAH (PAGI HARI ALMAMATER & DAFTAR)
// ==========================================
class SceneRumah extends Phaser.Scene {
    constructor() { super('SceneRumah'); }
    
    init(data) { 
        this.jalurPilihan = data.jalur || 'SNBT'; 
        this.fakultasPilihan = data.fakultas || ''; 
    }
    
    preload() {
        // Load kedua spritesheet
        this.load.spritesheet('player_walk', 'assets/player/player_almet.png', { frameWidth: 288, frameHeight: 289 }); // Baju Almamater
        this.load.spritesheet('player_casual', 'assets/player/player_biasa.png', { frameWidth: 288, frameHeight: 289 });
        this.load.image('bg_kamar_pagi', 'assets/scene/kamar_1213.png'); 
    }
    
    create() {
        this.moveLeft = false;
        this.moveRight = false;
        
        // --- LOGIKA NASKAH DIALOG ---
        if (this.jalurPilihan === 'SNBT') {
            this.storyLines = [{ nama: "Saya", teks: "Dua kali ditolak PTN... tapi tidak apa-apa." }, { nama: "Saya", teks: "Hari ini adalah lembaran baru di kampusku yang sekarang." }, { nama: "Saya", teks: "Ayo berangkat!" }];
        } else if (this.jalurPilihan === 'UNSAP') {
            this.storyLines = [{ nama: "Saya", teks: "Tugas hari ini cukup banyak, tapi tidak masalah." }, { nama: "Saya", teks: "Ayo berangkat ke kampus!" }];
        } else if (this.jalurPilihan === 'DAFTAR_UNSAP') {
            this.storyLines = [{ nama: "Saya", teks: "Lebih baik aku langsung mendaftar UNSAP saja hari ini." }, { nama: "Saya", teks: "Berkas-berkas fotokopi ijazah sudah siap. Ayo berangkat!" }];
        } else if (this.jalurPilihan === 'SIAP_KULIAH') {
            this.storyLines = [{ nama: "Saya", teks: "Akhirnya masa PKKMB selesai juga." }, { nama: "Saya", teks: `Hari ini aku mulai kuliah sebagai mahasiswa ${this.fakultasPilihan}.` }, { nama: "Saya", teks: "Semangat! Waktunya berangkat ke kampus." }];
        }

        this.worldWidth = 1213; 
        let bg = this.add.image(0, 0, 'bg_kamar_pagi').setOrigin(0, 0);
        bg.setDisplaySize(this.worldWidth, 400);

        let lantai = this.add.rectangle(this.worldWidth / 2, 400, this.worldWidth, 20, 0x000000, 0);
        this.physics.add.existing(lantai, true);

        // --- MENENTUKAN GAMBAR KARAKTER (Bebas vs Almamater) ---
        this.spriteTexture = (this.jalurPilihan === 'SIAP_KULIAH') ? 'player_walk' : 'player_casual';
        this.animWalkKey = 'walk_' + this.spriteTexture;

        this.player = this.physics.add.sprite(200, 340, this.spriteTexture, 1);
        this.player.body.setCollideWorldBounds(true); 
        this.physics.add.collider(this.player, lantai); 
        this.player.setScale(0.6); 
        this.player.setFlipX(false); 

        if (!this.anims.exists(this.animWalkKey)) {
            this.anims.create({ key: this.animWalkKey, frames: this.anims.generateFrameNumbers(this.spriteTexture, { start: 0, end: 2 }), frameRate: 5, repeat: -1 });
        }

        this.hintText = this.add.text(0, 0, '[ A ] Keluar', { font: 'bold 16px Arial', fill: '#ffffff', backgroundColor: '#8e44ad', padding: { x: 6, y: 4 } }).setOrigin(0.5, 1).setVisible(false).setDepth(100);
        this.tweens.add({ targets: this.hintText, y: '-=5', duration: 500, yoyo: true, repeat: -1 });

        let btnLeft = this.add.rectangle(80, 320, 70, 70, 0xbdc3c7, 0.6).setInteractive().setScrollFactor(0);
        let btnRight = this.add.rectangle(180, 320, 70, 70, 0xbdc3c7, 0.6).setInteractive().setScrollFactor(0);
        this.add.text(70, 305, '<', { font: 'bold 30px Arial', fill: '#000' }).setScrollFactor(0);
        this.add.text(170, 305, '>', { font: 'bold 30px Arial', fill: '#000' }).setScrollFactor(0);
        let btnInteract = this.add.rectangle(720, 320, 70, 70, 0x9b59b6, 0.8).setInteractive().setScrollFactor(0);
        this.add.text(705, 305, 'A', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        let btnPause = this.add.text(40, 40, '⏸️', { font: '30px Arial' }).setOrigin(0.5).setInteractive().setScrollFactor(0).setDepth(100);
        this.input.keyboard.on('keydown-ESC', () => btnPause.emit('pointerdown'));
        btnPause.on('pointerdown', () => {
            this.scene.pause(); 
            this.scene.launch('ScenePause', { sceneAsal: this.scene.key });
        });

        this.uiGroup = this.add.group();
        let bgDialog = this.add.rectangle(400, 100, 600, 120, 0x000000, 0.8).setScrollFactor(0).setDepth(150);
        this.namaText = this.add.text(120, 50, "", { font: 'bold 22px Arial', fill: '#f39c12' }).setScrollFactor(0).setDepth(150);
        this.dialogueText = this.add.text(120, 80, "", { font: '18px Arial', fill: '#ffffff', wordWrap: { width: 560 } }).setScrollFactor(0).setDepth(150);
        this.continueText = this.add.text(680, 140, "Klik A untuk melanjutkan ►", { font: 'italic 14px Arial', fill: '#aaaaaa' }).setOrigin(1, 0).setScrollFactor(0).setDepth(150);
        this.uiGroup.addMultiple([bgDialog, this.namaText, this.dialogueText, this.continueText]);
        this.tweens.add({ targets: this.continueText, alpha: 0.2, duration: 800, yoyo: true, repeat: -1 });

        this.isDialogueActive = true;
        this.dialogueIndex = 0;
        this.uiGroup.setVisible(true);
        this.namaText.setText(this.storyLines[0].nama);
        this.dialogueText.setText(this.storyLines[0].teks);

        btnLeft.on('pointerdown', () => this.moveLeft = true);
        btnLeft.on('pointerup', () => this.moveLeft = false);
        btnLeft.on('pointerout', () => this.moveLeft = false); 
        btnRight.on('pointerdown', () => this.moveRight = true);
        btnRight.on('pointerup', () => this.moveRight = false);
        btnRight.on('pointerout', () => this.moveRight = false);

        // --- KONTROL KEYBOARD (Desktop): WASD / Panah + Spasi untuk interaksi ---
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keysWASD = this.input.keyboard.addKeys('W,A,S,D');
        this.input.keyboard.on('keydown-SPACE', () => btnInteract.emit('pointerdown'));

        btnInteract.on('pointerdown', () => {
            if (this.isDialogueActive) {
                this.dialogueIndex++;
                if (this.dialogueIndex < this.storyLines.length) {
                    this.namaText.setText(this.storyLines[this.dialogueIndex].nama);
                    this.dialogueText.setText(this.storyLines[this.dialogueIndex].teks);
                } else {
                    this.isDialogueActive = false;
                    this.uiGroup.setVisible(false);
                }
                return; 
            }

            if (this.player.x > 1100) {
                this.cameras.main.fade(800, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    this.scene.start('SceneKampus', { jalur: this.jalurPilihan, fakultas: this.fakultasPilihan }); 
                });
            }
        });

        this.physics.world.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.fadeIn(800, 0, 0, 0); 
    }

    update() {
        if (this.isDialogueActive) {
            this.hintText.setVisible(false);
            this.player.body.setVelocityX(0);
            this.player.anims.stop();
            this.player.setTexture(this.spriteTexture, 1);
            return; 
        }
        
        if (this.player.x > 1100) {
            this.hintText.setVisible(true);
            this.hintText.setPosition(this.player.x, this.player.y - 100);
        } else {
            this.hintText.setVisible(false); 
        }
        
        if (this.moveLeft || this.cursors.left.isDown || this.keysWASD.A.isDown) {
            this.player.body.setVelocityX(-150); 
            this.player.setFlipX(true);
        } else if (this.moveRight || this.cursors.right.isDown || this.keysWASD.D.isDown) {
            this.player.body.setVelocityX(150);
            this.player.setFlipX(false);
        } else {
            this.player.body.setVelocityX(0);
        }
        
        let currentSpeed = Math.abs(Math.round(this.player.body.velocity.x));
        if (currentSpeed > 0) {
            this.player.anims.play(this.animWalkKey, true); 
        } else {
            this.player.anims.stop(); 
            this.player.setTexture(this.spriteTexture, 1); 
        }
    }
}

// ==========================================
// SCENE 2: KAMPUS (DEPAN GEDUNG GERBANG)
// ==========================================
class SceneKampus extends Phaser.Scene {
    constructor() { super('SceneKampus'); }

    init(data) {
        this.jalurPilihan = data.jalur || '';
        this.fakultasPilihan = data.fakultas || '';
    }

    preload() {
        this.load.image('bg-kampus', 'assets/scene/kampus_unsap.png'); 
        this.load.spritesheet('player_walk', 'assets/player/player_almet.png', { frameWidth: 288, frameHeight: 289 }); 
        this.load.spritesheet('player_casual', 'assets/player/player_biasa.png', { frameWidth: 288, frameHeight: 289 }); 
    }

    create() {
        this.moveLeft = false;
        this.moveRight = false;
        
        let bg = this.add.image(0, 0, 'bg-kampus').setOrigin(0, 0); 
        bg.setDisplaySize(800, 400); // Paksa melar penuhi layar!
        this.worldWidth = 800;

        let trotoarTabrakan = this.add.rectangle(this.worldWidth / 2, 380, this.worldWidth, 20, 0x000000, 0);
        this.physics.add.existing(trotoarTabrakan, true); 

        // --- MENENTUKAN GAMBAR KARAKTER ---
        this.spriteTexture = (this.jalurPilihan === 'SIAP_KULIAH') ? 'player_walk' : 'player_casual';
        this.animWalkKey = 'walk_' + this.spriteTexture;

        this.player = this.physics.add.sprite(50, 330, this.spriteTexture, 1);
        this.player.body.setCollideWorldBounds(true); 
        this.physics.add.collider(this.player, trotoarTabrakan); 
        this.player.setScale(0.3); 

        if (!this.anims.exists(this.animWalkKey)) {
            this.anims.create({ key: this.animWalkKey, frames: this.anims.generateFrameNumbers(this.spriteTexture, { start: 0, end: 2 }), frameRate: 8, repeat: -1 });
        }

        let teksHint = (this.jalurPilihan === 'SIAP_KULIAH') ? '[ A ] Masuk Kelas' : '[ A ] Masuk Kampus';
        this.hintText = this.add.text(0, 0, teksHint, { font: 'bold 14px Arial', fill: '#ffffff', backgroundColor: '#e74c3c', padding: { x: 6, y: 4 } }).setOrigin(0.5, 1).setVisible(false).setDepth(100);
        this.tweens.add({ targets: this.hintText, y: '-=5', duration: 500, yoyo: true, repeat: -1 });

        let btnLeft = this.add.rectangle(80, 320, 70, 70, 0x7f8c8d, 0.6).setInteractive().setScrollFactor(0);
        let btnRight = this.add.rectangle(180, 320, 70, 70, 0x7f8c8d, 0.6).setInteractive().setScrollFactor(0);
        this.add.text(70, 305, '<', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        this.add.text(170, 305, '>', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        let btnInteract = this.add.rectangle(720, 320, 70, 70, 0x9b59b6, 0.8).setInteractive().setScrollFactor(0);
        this.add.text(705, 305, 'A', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        let btnPause = this.add.text(40, 40, '⏸️', { font: '30px Arial' }).setOrigin(0.5).setInteractive().setScrollFactor(0).setDepth(100);
        this.input.keyboard.on('keydown-ESC', () => btnPause.emit('pointerdown'));
        btnPause.on('pointerdown', () => {
            this.scene.pause(); 
            this.scene.launch('ScenePause', { sceneAsal: this.scene.key });
        });

        this.uiGroup = this.add.group();
        let bgDialog = this.add.rectangle(400, 100, 600, 120, 0x000000, 0.8).setScrollFactor(0).setDepth(150);
        this.namaText = this.add.text(120, 50, "", { font: 'bold 22px Arial', fill: '#f39c12' }).setScrollFactor(0).setDepth(150);
        this.dialogueText = this.add.text(120, 80, "", { font: '18px Arial', fill: '#ffffff', wordWrap: { width: 560 } }).setScrollFactor(0).setDepth(150);
        this.continueText = this.add.text(680, 140, "Klik A untuk melanjutkan ►", { font: 'italic 14px Arial', fill: '#aaaaaa' }).setOrigin(1, 0).setScrollFactor(0).setDepth(150);
        this.uiGroup.addMultiple([bgDialog, this.namaText, this.dialogueText, this.continueText]);
        this.tweens.add({ targets: this.continueText, alpha: 0.2, duration: 800, yoyo: true, repeat: -1 });

        if (this.jalurPilihan === 'SIAP_KULIAH') {
            this.storyLines = [{ nama: "Saya", teks: "Akhirnya sampai di kampus." }, { nama: "Saya", teks: "Hari pertamaku kuliah! Ayo langsung masuk ke kelas." }];
        } else {
            this.storyLines = [{ nama: "Saya", teks: "Akhirnya sampai juga..." }, { nama: "Saya", teks: "Waktunya kita mendaftar. Aku harus masuk ke dalam." }];
        }

        this.isDialogueActive = true; 
        this.dialogueIndex = 0;
        this.namaText.setText(this.storyLines[0].nama);
        this.dialogueText.setText(this.storyLines[0].teks);

        btnLeft.on('pointerdown', () => this.moveLeft = true);
        btnLeft.on('pointerup', () => this.moveLeft = false);
        btnLeft.on('pointerout', () => this.moveLeft = false); 
        btnRight.on('pointerdown', () => this.moveRight = true);
        btnRight.on('pointerup', () => this.moveRight = false);
        btnRight.on('pointerout', () => this.moveRight = false);

        // --- KONTROL KEYBOARD (Desktop): WASD / Panah + Spasi untuk interaksi ---
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keysWASD = this.input.keyboard.addKeys('W,A,S,D');
        this.input.keyboard.on('keydown-SPACE', () => btnInteract.emit('pointerdown'));

        btnInteract.on('pointerdown', () => {
            if (this.isDialogueActive) {
                this.dialogueIndex++;
                if (this.dialogueIndex < this.storyLines.length) {
                    this.namaText.setText(this.storyLines[this.dialogueIndex].nama);
                    this.dialogueText.setText(this.storyLines[this.dialogueIndex].teks);
                } else {
                    this.isDialogueActive = false; 
                    this.uiGroup.setVisible(false); 
                }
                return; 
            }

            if (this.player.x > 200 && this.player.x < 550) {
                this.cameras.main.fade(800, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    if (this.jalurPilihan === 'SIAP_KULIAH') {
                        this.scene.start('SceneRuangKelas', { fakultas: this.fakultasPilihan }); 
                    } else {
                        this.scene.start('SceneAreaKampus', { jalur: this.jalurPilihan, fakultas: this.fakultasPilihan }); 
                    }
                });
            }
        });

        this.physics.world.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.fadeIn(800, 0, 0, 0);
    }

    update() {
        if (this.isDialogueActive) {
            this.hintText.setVisible(false);
            this.player.body.setVelocityX(0);
            this.player.anims.stop();
            this.player.setTexture(this.spriteTexture, 1);
            return; 
        }

        if (this.player.x > 200 && this.player.x < 550) {
            this.hintText.setVisible(true);
            this.hintText.setPosition(this.player.x, this.player.y - 60);
        } else {
            this.hintText.setVisible(false); 
        }

        if (this.moveLeft || this.cursors.left.isDown || this.keysWASD.A.isDown) {
            this.player.body.setVelocityX(-120);
            this.player.setFlipX(true);
        } else if (this.moveRight || this.cursors.right.isDown || this.keysWASD.D.isDown) {
            this.player.body.setVelocityX(120);
            this.player.setFlipX(false);
        } else {
            this.player.body.setVelocityX(0);
        }

        let currentSpeed = Math.abs(Math.round(this.player.body.velocity.x));
        if (currentSpeed > 0) {
            this.player.anims.play(this.animWalkKey, true); 
        } else {
            this.player.anims.stop(); 
            this.player.setTexture(this.spriteTexture, 1); 
        }
    }
}

// ==========================================
// SCENE 3: LORONG KAMPUS (MENGGANTIKAN KELAS)
// ==========================================
class SceneRuangKelas extends Phaser.Scene {
    constructor() { super('SceneRuangKelas'); } 

    preload() {
        // Ganti 'lorong_kampus.png' dengan nama file gambar aslimu jika berbeda
        this.load.image('bg_lorong', 'assets/scene/lorong_kampus.png');
        this.load.image('teman1', 'assets/player/teman1.png'); // Rambut Hitam
        this.load.image('teman2', 'assets/player/teman2.png'); // Rambut Pirang
    }

    create() {
        this.moveLeft = false;
        this.moveRight = false;
        this.isDialogueActive = false;
        this.dialogueIndex = 0;

        let bg = this.add.image(0, 0, 'bg_lorong').setOrigin(0, 0);
        bg.setDisplaySize(1385, 400); 
        this.worldWidth = 1385; 

        // --- PERBAIKAN TENGGELAM: Lantai dinaikkan dari 350 ke 335 ---
        let lantai = this.add.rectangle(this.worldWidth / 2, 360, this.worldWidth, 20, 0x000000, 0);
        this.physics.add.existing(lantai, true);

        // Teman 1 menghadap ke kanan (ke arah teman 2)
        this.teman1 = this.add.image(1050, 280, 'teman1').setScale(0.5).setFlipX(false); 
        // Teman 2 menghadap ke kiri (ke arah teman 1 & MC)
        this.teman2 = this.add.image(1130, 280, 'teman2').setScale(0.5).setFlipX(true);

        // --- PERBAIKAN ANIMASI ---
        // Kita gunakan nama kunci animasi yang sesuai dengan almamater
        this.spriteTexture = 'player_walk';
        this.animWalkKey = 'walk_' + this.spriteTexture;

        this.player = this.physics.add.sprite(100, 280, this.spriteTexture, 1);
        this.player.body.setCollideWorldBounds(true); 
        this.physics.add.collider(this.player, lantai); 
        this.player.setScale(0.6); 
        this.player.body.setOffset(0, 30); 
        

        // Buat animasi jika belum ada
        if (!this.anims.exists(this.animWalkKey)) {
            this.anims.create({ key: this.animWalkKey, frames: this.anims.generateFrameNumbers(this.spriteTexture, { start: 0, end: 2 }), frameRate: 8, repeat: -1 });
        }

        this.storyLines = [
            { nama: "Teman 1", teks: "Woi Kal! Sini gabung, mumpung dosennya belum masuk." },
            { nama: "Saya", teks: "Eh kalian, udah dari tadi nunggu di lorong?" },
            { nama: "Teman 2", teks: "Lumayan lah. Gimana rasanya hari pertama ngampus di sini?" },
            { nama: "Saya", teks: "Ternyata asik juga! Lingkungannya enak dan temen-temennya seru." },
            { nama: "Teman 1", teks: "Mantap! Eh, bentar lagi jam masuk nih." },
            { nama: "Saya", teks: "Tunggu bentar, sebelum mulai pusing mikirin Mata Kuliah, kita foto bareng dulu yuk buat kenang-kenangan!" }
        ];

        this.hintText = this.add.text(0, 0, '[ A ] Sapa Teman', { font: 'bold 14px Arial', fill: '#ffffff', backgroundColor: '#e74c3c', padding: { x: 6, y: 4 } }).setOrigin(0.5, 1).setVisible(false).setDepth(100);
        this.tweens.add({ targets: this.hintText, y: '-=5', duration: 500, yoyo: true, repeat: -1 });

        let btnLeft = this.add.rectangle(80, 320, 70, 70, 0x95a5a6, 0.6).setInteractive().setScrollFactor(0);
        let btnRight = this.add.rectangle(180, 320, 70, 70, 0x95a5a6, 0.6).setInteractive().setScrollFactor(0);
        this.add.text(70, 305, '<', { font: 'bold 30px Arial', fill: '#000' }).setScrollFactor(0);
        this.add.text(170, 305, '>', { font: 'bold 30px Arial', fill: '#000' }).setScrollFactor(0);
        let btnInteract = this.add.rectangle(720, 320, 70, 70, 0x9b59b6, 0.8).setInteractive().setScrollFactor(0);
        this.add.text(705, 305, 'A', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        let btnPause = this.add.text(40, 40, '⏸️', { font: '30px Arial' }).setOrigin(0.5).setInteractive().setScrollFactor(0).setDepth(100);
        this.input.keyboard.on('keydown-ESC', () => btnPause.emit('pointerdown'));
        btnPause.on('pointerdown', () => {
            this.scene.pause(); 
            this.scene.launch('ScenePause', { sceneAsal: this.scene.key });
        });

        this.uiGroup = this.add.group();
        let bgDialog = this.add.rectangle(400, 100, 600, 120, 0x000000, 0.8).setScrollFactor(0).setDepth(150);
        this.namaText = this.add.text(120, 50, "", { font: 'bold 22px Arial', fill: '#f39c12' }).setScrollFactor(0).setDepth(150);
        this.dialogueText = this.add.text(120, 80, "", { font: '18px Arial', fill: '#ffffff', wordWrap: { width: 560 } }).setScrollFactor(0).setDepth(150);
        this.continueText = this.add.text(680, 140, "Klik A untuk melanjutkan ►", { font: 'italic 14px Arial', fill: '#aaaaaa' }).setOrigin(1, 0).setScrollFactor(0).setDepth(150);
        this.uiGroup.addMultiple([bgDialog, this.namaText, this.dialogueText, this.continueText]);
        this.uiGroup.setVisible(false);
        this.tweens.add({ targets: this.continueText, alpha: 0.2, duration: 800, yoyo: true, repeat: -1 });

        btnLeft.on('pointerdown', () => this.moveLeft = true);
        btnLeft.on('pointerup', () => this.moveLeft = false);
        btnLeft.on('pointerout', () => this.moveLeft = false); 
        btnRight.on('pointerdown', () => this.moveRight = true);
        btnRight.on('pointerup', () => this.moveRight = false);
        btnRight.on('pointerout', () => this.moveRight = false);

        // --- KONTROL KEYBOARD (Desktop): WASD / Panah + Spasi untuk interaksi ---
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keysWASD = this.input.keyboard.addKeys('W,A,S,D');
        this.input.keyboard.on('keydown-SPACE', () => btnInteract.emit('pointerdown'));

        btnInteract.on('pointerdown', () => {
            if (this.player.x > 950) {
                if (!this.isDialogueActive) {
                    this.isDialogueActive = true;
                    this.dialogueIndex = 0;
                    this.uiGroup.setVisible(true);
                    
                    let konten = this.storyLines[this.dialogueIndex];
                    this.namaText.setText(konten.nama);
                    this.dialogueText.setText(konten.teks);
                    
                    this.player.body.setVelocityX(0); 
                    this.player.anims.stop(); 
                    this.player.setTexture(this.spriteTexture, 1); 
                } else {
                    this.dialogueIndex++;
                    if (this.dialogueIndex < this.storyLines.length) {
                        let konten = this.storyLines[this.dialogueIndex];
                        this.namaText.setText(konten.nama);
                        this.dialogueText.setText(konten.teks);
                    } else {
                        this.isDialogueActive = false;
                        this.uiGroup.setVisible(false);
                        
                        this.cameras.main.fade(800, 0, 0, 0);
                        this.cameras.main.once('camerafadeoutcomplete', () => {
                            this.scene.start('SceneEndingUNSAP'); 
                        });
                    }
                }
            }
        });

        this.physics.world.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.fadeIn(800, 0, 0, 0);
    }

    update() {
        if (this.isDialogueActive) {
            this.hintText.setVisible(false);
            this.player.body.setVelocityX(0);
            this.player.anims.stop();
            this.player.setTexture(this.spriteTexture, 1);
            return; 
        }

        if (this.player.x > 950) {
            this.hintText.setVisible(true);
            this.hintText.setPosition(this.player.x, this.player.y - 60);
        } else {
            this.hintText.setVisible(false); 
        }

        if (this.moveLeft || this.cursors.left.isDown || this.keysWASD.A.isDown) {
            this.player.body.setVelocityX(-120);
            this.player.setFlipX(true);
        } else if (this.moveRight || this.cursors.right.isDown || this.keysWASD.D.isDown) {
            this.player.body.setVelocityX(120);
            this.player.setFlipX(false);
        } else {
            this.player.body.setVelocityX(0);
        }

        let currentSpeed = Math.abs(Math.round(this.player.body.velocity.x));
        if (currentSpeed > 0) {
            // Gunakan kunci animasi yang benar di sini
            this.player.anims.play(this.animWalkKey, true); 
        } else {
            this.player.anims.stop(); 
            this.player.setTexture(this.spriteTexture, 1); 
        }
    }
}

// ==========================================
// SCENE: ENDING UNSAP (FOTO BERSAMA)
// ==========================================
class SceneEndingUNSAP extends Phaser.Scene {
    constructor() { super('SceneEndingUNSAP'); }

    create() {
        this.add.rectangle(0, 0, 800, 400, 0x34495e).setOrigin(0, 0);

        // Efek Flash Kamera Putih
        this.cameras.main.flash(600, 255, 255, 255); 

        let teksAkhir = this.add.text(400, 200, "Meski jalanku tidak sesuai dengan rencana awal,\nternyata aku bisa menemukan kebahagiaanku di sini.\n\nTerima kasih sudah memainkan Demo ini!", { 
            font: 'bold 22px Arial', fill: '#ffffff', align: 'center', lineSpacing: 10 
        }).setOrigin(0.5).setAlpha(0); 

        this.tweens.add({
            targets: teksAkhir,
            alpha: 1,
            delay: 800, 
            duration: 1500,
            onComplete: () => {
                this.time.delayedCall(5000, () => {
                    this.cameras.main.fade(1000, 0, 0, 0);
                    this.cameras.main.once('camerafadeoutcomplete', () => {
                        this.scene.start('SceneMainMenu'); 
                    });
                });
            }
        });
    }
}

// ==========================================
// SCENE 2.5: AREA DALAM KAMPUS (FKIP & PARKIRAN)
// ==========================================
class SceneAreaKampus extends Phaser.Scene {
    constructor() { super('SceneAreaKampus'); }

    init(data) {
        this.jalurPilihan = data.jalur || '';
        this.fakultasPilihan = data.fakultas || '';
    }

    preload() {
        this.load.image('bg_area_kampus', 'assets/scene/area_kampus.png'); 
        this.load.spritesheet('player_walk', 'assets/player/player_almet.png', { frameWidth: 288, frameHeight: 289 }); 
        this.load.spritesheet('player_casual', 'assets/player/player_biasa.png', { frameWidth: 288, frameHeight: 289 }); 
    }

    create() {
        this.moveLeft = false;
        this.moveRight = false;
        
        let bg = this.add.image(0, 0, 'bg_area_kampus').setOrigin(0, 0);
        let scaleY = 400 / bg.height; 
        bg.setScale(scaleY);
        this.worldWidth = bg.displayWidth; 

        let lantai = this.add.rectangle(this.worldWidth / 2, 360, this.worldWidth, 20, 0x000000, 0);
        this.physics.add.existing(lantai, true); 

        // --- MENENTUKAN GAMBAR KARAKTER ---
        this.spriteTexture = (this.jalurPilihan === 'SIAP_KULIAH') ? 'player_walk' : 'player_casual';
        this.animWalkKey = 'walk_' + this.spriteTexture;

        this.player = this.physics.add.sprite(this.worldWidth - 100, 300, this.spriteTexture, 1);
        this.player.body.setCollideWorldBounds(true); 
        this.physics.add.collider(this.player, lantai); 
        this.player.setScale(0.3); 
        this.player.setFlipX(true); 

        if (!this.anims.exists(this.animWalkKey)) {
            this.anims.create({ key: this.animWalkKey, frames: this.anims.generateFrameNumbers(this.spriteTexture, { start: 0, end: 2 }), frameRate: 8, repeat: -1 });
        }

        let teksHintTujuan = (this.jalurPilihan === 'SIAP_KULIAH') ? '[ A ] Masuk Kelas' : '[ A ] Pergi ke Gedung PMB';
        this.hintText = this.add.text(0, 0, teksHintTujuan, { font: 'bold 14px Arial', fill: '#ffffff', backgroundColor: '#e74c3c', padding: { x: 6, y: 4 } }).setOrigin(0.5, 1).setVisible(false).setDepth(100);
        this.tweens.add({ targets: this.hintText, y: '-=5', duration: 500, yoyo: true, repeat: -1 });

        let btnLeft = this.add.rectangle(80, 320, 70, 70, 0x7f8c8d, 0.6).setInteractive().setScrollFactor(0);
        let btnRight = this.add.rectangle(180, 320, 70, 70, 0x7f8c8d, 0.6).setInteractive().setScrollFactor(0);
        this.add.text(70, 305, '<', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        this.add.text(170, 305, '>', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        let btnInteract = this.add.rectangle(720, 320, 70, 70, 0x9b59b6, 0.8).setInteractive().setScrollFactor(0);
        this.add.text(705, 305, 'A', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        let btnPause = this.add.text(40, 40, '⏸️', { font: '30px Arial' }).setOrigin(0.5).setInteractive().setScrollFactor(0).setDepth(100);
        this.input.keyboard.on('keydown-ESC', () => btnPause.emit('pointerdown'));
        btnPause.on('pointerdown', () => {
            this.scene.pause(); 
            this.scene.launch('ScenePause', { sceneAsal: this.scene.key });
        });

        btnLeft.on('pointerdown', () => this.moveLeft = true);
        btnLeft.on('pointerup', () => this.moveLeft = false);
        btnLeft.on('pointerout', () => this.moveLeft = false); 
        btnRight.on('pointerdown', () => this.moveRight = true);
        btnRight.on('pointerup', () => this.moveRight = false);
        btnRight.on('pointerout', () => this.moveRight = false);

        // --- KONTROL KEYBOARD (Desktop): WASD / Panah + Spasi untuk interaksi ---
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keysWASD = this.input.keyboard.addKeys('W,A,S,D');
        this.input.keyboard.on('keydown-SPACE', () => btnInteract.emit('pointerdown'));

        btnInteract.on('pointerdown', () => {
            if (this.player.x < 80) {
                this.cameras.main.fade(800, 0, 0, 0);
                this.cameras.main.once('camerafadeoutcomplete', () => {
                    if (this.jalurPilihan === 'SIAP_KULIAH') {
                        this.scene.start('SceneRuangKelas', { fakultas: this.fakultasPilihan }); 
                    } else {
                        this.scene.start('SceneKantorPMB'); 
                    }
                });
            }
        });

        this.physics.world.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.fadeIn(800, 0, 0, 0);
    }

    update() {
        if (this.player.x < 80) {
            this.hintText.setVisible(true);
            this.hintText.setPosition(this.player.x, this.player.y - 60);
        } else {
            this.hintText.setVisible(false); 
        }

        if (this.moveLeft || this.cursors.left.isDown || this.keysWASD.A.isDown) {
            this.player.body.setVelocityX(-120);
            this.player.setFlipX(true);
        } else if (this.moveRight || this.cursors.right.isDown || this.keysWASD.D.isDown) {
            this.player.body.setVelocityX(120);
            this.player.setFlipX(false);
        } else {
            this.player.body.setVelocityX(0);
        }

        let currentSpeed = Math.abs(Math.round(this.player.body.velocity.x));
        if (currentSpeed > 0) {
            this.player.anims.play(this.animWalkKey, true); 
        } else {
            this.player.anims.stop(); 
            this.player.setTexture(this.spriteTexture, 1); 
        }
    }
}

// ==========================================
// SCENE 2.7: KANTOR PMB & PILIH FAKULTAS
// ==========================================
class SceneKantorPMB extends Phaser.Scene {
    constructor() { super('SceneKantorPMB'); }

    preload() { 
        this.load.image('bg_pmb', 'assets/scene/ruang_pmb.png'); 
        this.load.spritesheet('player_casual', 'assets/player/player_biasa.png', { frameWidth: 288, frameHeight: 289 }); // PASTIKAN NAMANYA BENAR
    }

    create() {
        this.moveLeft = false;
        this.moveRight = false;
        
        let bg = this.add.image(0, 0, 'bg_pmb').setOrigin(0, 0);
        let scaleY = 400 / bg.height; 
        bg.setScale(scaleY);
        this.worldWidth = bg.displayWidth; 

        let lantai = this.add.rectangle(this.worldWidth / 2, 320, this.worldWidth, 20, 0x000000, 0);
        this.physics.add.existing(lantai, true); 

        // KARENA INI SCENE MENDAFTAR, SELALU PAKAI BAJU BEBAS
        this.player = this.physics.add.sprite(50, 280, 'player_casual', 1);
        this.player.body.setCollideWorldBounds(true); 
        this.physics.add.collider(this.player, lantai); 
        this.player.setScale(0.7); 

        if (!this.anims.exists('walk_casual')) {
            this.anims.create({ key: 'walk_casual', frames: this.anims.generateFrameNumbers('player_casual', { start: 0, end: 2 }), frameRate: 5, repeat: -1 });
        }

        this.hintText = this.add.text(0, 0, '[ A ] Bicara dengan Staff', { font: 'bold 14px Arial', fill: '#ffffff', backgroundColor: '#2980b9', padding: { x: 6, y: 4 } }).setOrigin(0.5, 1).setVisible(false).setDepth(100);
        this.tweens.add({ targets: this.hintText, y: '-=5', duration: 500, yoyo: true, repeat: -1 });

        let btnLeft = this.add.rectangle(80, 320, 70, 70, 0x7f8c8d, 0.6).setInteractive().setScrollFactor(0);
        let btnRight = this.add.rectangle(180, 320, 70, 70, 0x7f8c8d, 0.6).setInteractive().setScrollFactor(0);
        this.add.text(70, 305, '<', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        this.add.text(170, 305, '>', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        let btnInteract = this.add.rectangle(720, 320, 70, 70, 0x9b59b6, 0.8).setInteractive().setScrollFactor(0);
        this.add.text(705, 305, 'A', { font: 'bold 30px Arial', fill: '#fff' }).setScrollFactor(0);
        let btnPause = this.add.text(40, 40, '⏸️', { font: '30px Arial' }).setOrigin(0.5).setInteractive().setScrollFactor(0).setDepth(100);
        this.input.keyboard.on('keydown-ESC', () => btnPause.emit('pointerdown'));
        btnPause.on('pointerdown', () => {
            this.scene.pause(); 
            this.scene.launch('ScenePause', { sceneAsal: this.scene.key });
        });

        this.uiGroup = this.add.group();
        let bgDialog = this.add.rectangle(400, 100, 600, 120, 0x000000, 0.8).setScrollFactor(0).setDepth(150);
        this.namaText = this.add.text(120, 50, "", { font: 'bold 22px Arial', fill: '#f39c12' }).setScrollFactor(0).setDepth(150);
        this.dialogueText = this.add.text(120, 80, "", { font: '18px Arial', fill: '#ffffff', wordWrap: { width: 560 } }).setScrollFactor(0).setDepth(150);
        this.continueText = this.add.text(680, 140, "Klik A untuk melanjutkan ►", { font: 'italic 14px Arial', fill: '#aaaaaa' }).setOrigin(1, 0).setScrollFactor(0).setDepth(150);
        this.uiGroup.addMultiple([bgDialog, this.namaText, this.dialogueText, this.continueText]);
        this.uiGroup.setVisible(false);
        this.tweens.add({ targets: this.continueText, alpha: 0.2, duration: 800, yoyo: true, repeat: -1 });

        this.isChoosing = false;
        this.pilihanFakultas = ""; 
        this.choiceGroup = this.add.group();
        let bgChoice = this.add.rectangle(400, 200, 800, 400, 0x000000, 0.7).setScrollFactor(0).setDepth(200);
        let txtJudulChoice = this.add.text(400, 50, "Pilih Fakultas Tujuan:", { font: 'bold 24px Arial', fill: '#ffffff' }).setOrigin(0.5).setDepth(200);
        
        let fakultasList = ["FKIP", "FEB", "FIB", "FISIP", "FTI", "STAI", "FIKES"];
        this.choiceGroup.addMultiple([bgChoice, txtJudulChoice]);
        
        for (let i = 0; i < fakultasList.length; i++) {
            let col = i % 3;
            let row = Math.floor(i / 3);
            let btnX = 200 + (col * 200);
            let btnY = 120 + (row * 70);
            
            let btnFakultas = this.add.rectangle(btnX, btnY, 150, 50, 0x27ae60, 1).setInteractive().setDepth(200);
            let txtFakultas = this.add.text(btnX, btnY, fakultasList[i], { font: 'bold 20px Arial', fill: '#ffffff' }).setOrigin(0.5).setDepth(200);
            
            this.choiceGroup.addMultiple([btnFakultas, txtFakultas]);

            btnFakultas.on('pointerdown', () => {
                if (!this.isChoosing) return;
                this.pilihanFakultas = fakultasList[i];
                this.isChoosing = false;
                this.choiceGroup.setVisible(false);
                this.dialogueIndex++;
                this.continueText.setVisible(true);
                this.updateDialogue();
            });
        }
        this.choiceGroup.setVisible(false);

        this.storyLines = [
            { nama: "Staff PMB", teks: "Halo, selamat datang di UNSAP. Apakah ada yang bisa saya bantu?" },
            { nama: "Saya", teks: "Halo Ibu, saya ingin mendaftar PMB di kampus ini." },
            { nama: "Staff PMB", teks: "Baik, silakan serahkan berkas-berkas yang sudah ditentukan oleh PMB dan lengkapi formulir registrasi." },
            { nama: "Sistem", teks: "[ MENGISI FORMULIR ]" }, 
            { nama: "Staff PMB", teks: "Data sudah kami terima. Silakan masuk ke ruangan tes. Untuk hasil kelulusan nanti diinformasikan lewat E-mail ya." },
            { nama: "Saya", teks: "Baik, terima kasih banyak Ibu." }
        ];

        this.isDialogueActive = false;
        this.dialogueIndex = 0;

        btnLeft.on('pointerdown', () => this.moveLeft = true);
        btnLeft.on('pointerup', () => this.moveLeft = false);
        btnLeft.on('pointerout', () => this.moveLeft = false); 
        btnRight.on('pointerdown', () => this.moveRight = true);
        btnRight.on('pointerup', () => this.moveRight = false);
        btnRight.on('pointerout', () => this.moveRight = false);

        // --- KONTROL KEYBOARD (Desktop): WASD / Panah + Spasi untuk interaksi ---
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keysWASD = this.input.keyboard.addKeys('W,A,S,D');
        this.input.keyboard.on('keydown-SPACE', () => btnInteract.emit('pointerdown'));

        btnInteract.on('pointerdown', () => {
            if (this.isChoosing) return; 

            if (this.player.x > 300 && this.player.x < 500) {
                if (!this.isDialogueActive) {
                    this.isDialogueActive = true;
                    this.dialogueIndex = 0;
                    this.uiGroup.setVisible(true);
                    this.updateDialogue();
                    this.player.body.setVelocityX(0); 
                    this.player.anims.stop(); 
                    this.player.setTexture('player_casual', 1); 
                } else {
                    if (this.dialogueIndex === 2) { 
                        this.dialogueIndex++;
                        this.updateDialogue();
                        this.isChoosing = true;
                        this.choiceGroup.setVisible(true);
                        this.continueText.setVisible(false);
                    } else if (this.dialogueIndex < this.storyLines.length - 1) {
                        this.dialogueIndex++;
                        this.updateDialogue();
                    } else {
                        this.isDialogueActive = false;
                        this.uiGroup.setVisible(false);
                        this.cameras.main.fade(800, 0, 0, 0);
                        this.cameras.main.once('camerafadeoutcomplete', () => {
                            this.scene.start('SceneTransisiLulus', { fakultas: this.pilihanFakultas }); 
                        });
                    }
                }
            }
        });

        this.physics.world.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setBounds(0, 0, this.worldWidth, 400);
        this.cameras.main.fadeIn(800, 0, 0, 0);
    }

    updateDialogue() {
        let konten = this.storyLines[this.dialogueIndex];
        this.namaText.setText(konten.nama);
        if (this.dialogueIndex === 4) {
            this.dialogueText.setText(`Data untuk fakultas ${this.pilihanFakultas} sudah kami terima. Silakan masuk ke ruangan tes. Untuk hasil kelulusan nanti diinformasikan lewat E-mail ya.`);
        } else {
            this.dialogueText.setText(konten.teks);
        }
    }

    update() {
        if (this.isDialogueActive) {
            this.hintText.setVisible(false);
            this.player.body.setVelocityX(0);
            this.player.anims.stop();
            this.player.setTexture('player_casual', 1);
            return; 
        }

        if (this.player.x > 300 && this.player.x < 500) {
            this.hintText.setVisible(true);
            this.hintText.setPosition(this.player.x, this.player.y - 80);
        } else {
            this.hintText.setVisible(false); 
        }

        if (this.moveLeft || this.cursors.left.isDown || this.keysWASD.A.isDown) {
            this.player.body.setVelocityX(-120);
            this.player.setFlipX(true);
        } else if (this.moveRight || this.cursors.right.isDown || this.keysWASD.D.isDown) {
            this.player.body.setVelocityX(120);
            this.player.setFlipX(false);
        } else {
            this.player.body.setVelocityX(0);
        }

        let currentSpeed = Math.abs(Math.round(this.player.body.velocity.x));
        if (currentSpeed > 0) {
            this.player.anims.play('walk_casual', true); 
        } else {
            this.player.anims.stop(); 
            this.player.setTexture('player_casual', 1); 
        }
    }
}

// ==========================================
// SCENE 2.8: TRANSISI EMAIL LULUS & TIME SKIP
// ==========================================
class SceneTransisiLulus extends Phaser.Scene {
    constructor() { super('SceneTransisiLulus'); }

    init(data) {
        this.fakultasPilihan = data.fakultas || "Kampus"; 
    }

    create() {
        this.cameras.main.setBackgroundColor('#111111'); 

        let narasiList = [
            `[ Notifikasi E-mail Masuk ]\n\nSelamat! Anda dinyatakan LULUS seleksi\npenerimaan mahasiswa baru di ${this.fakultasPilihan}.`,
            "Beberapa bulan kemudian...",
            "Masa PKKMB yang melelahkan akhirnya telah selesai.\nHari ini adalah hari pertamaku masuk kelas\nuntuk memulai kegiatan perkuliahan yang sesungguhnya."
        ];

        this.tampilkanNarasi(narasiList, 0);
    }

    tampilkanNarasi(list, index) {
        if (index >= list.length) {
            this.cameras.main.fade(1000, 0, 0, 0);
            this.cameras.main.once('camerafadeoutcomplete', () => {
                // Lempar data ke rumah dengan status SIAP_KULIAH
                this.scene.start('SceneRumah', { jalur: 'SIAP_KULIAH', fakultas: this.fakultasPilihan }); 
            });
            return;
        }

        let warnaTeks = index === 0 ? '#2ecc71' : '#ffffff'; 
        let ukuranTeks = index === 1 ? 'italic 24px Arial' : '20px Arial';

        let teksTengah = this.add.text(400, 200, list[index], { 
            font: ukuranTeks, fill: warnaTeks, align: 'center', lineSpacing: 10
        }).setOrigin(0.5).setAlpha(0);

        this.tweens.add({
            targets: teksTengah,
            alpha: 1,
            duration: 1500, 
            onComplete: () => {
                this.time.delayedCall(3000, () => { 
                    this.tweens.add({
                        targets: teksTengah,
                        alpha: 0,
                        duration: 1000, 
                        onComplete: () => {
                            teksTengah.destroy(); 
                            this.tampilkanNarasi(list, index + 1); 
                        }
                    });
                });
            }
        });
    }
}


// ==========================================
// KONFIGURASI GAME 
// ==========================================
const config = {
    type: Phaser.AUTO,
    pixelArt: true,
    scale: {
        mode: Phaser.Scale.FIT, 
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 800, 
        height: 400 
    },
    physics: {
        default: 'arcade',
        arcade: { gravity: { y: 500 }, debug: false } 
    },
    // Pastikan SceneRuangKelas dimasukkan ke dalam daftar ini
    scene: [SceneMainMenu, SceneAbout, ScenePause, SceneIntro, ScenePengumuman, SceneTransisi, SceneVNSNBT, SceneRumah, SceneKampus, SceneAreaKampus, SceneTransisiLulus, SceneKantorPMB, SceneRuangKelas, SceneEndingUNSAP]
};

const game = new Phaser.Game(config);
