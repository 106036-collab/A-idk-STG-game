// 定義主要的遊戲場景
class MainScene extends Phaser.Scene {

    constructor() {
        super({ key: 'MainScene' });
    }

    // 1. 載入資源 (Load)
    preload() {
        // 假設您的玩家圖片放在 assets/player.png
        this.load.image('player', 'assets/player.png');
    }

    // 2. 創建物件 (Create)
    create() {
        // 設置背景色
        this.cameras.main.setBackgroundColor('#1e1e1e'); 

        // 創建玩家精靈，位置在畫面的中央底部
        const gameWidth = this.sys.game.config.width;
        const gameHeight = this.sys.game.config.height;

        this.player = this.physics.add.sprite(
            gameWidth / 2, 
            gameHeight - 50, 
            'player'
        );
        this.player.setCollideWorldBounds(true); // 讓玩家不會超出邊界
        
        // 設置玩家的碰撞體積（模擬 STG 小判定點）
        this.player.body.setSize(10, 10); 
        this.player.body.setOffset(
            (this.player.width - 10) / 2, 
            (this.player.height - 10) / 2
        );

        // 獲取鍵盤輸入
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyZ = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z); // 射擊鍵
    }

    // 3. 更新邏輯 (Update) - 每幀都會執行
    update() {
        this.handlePlayerMovement();
        // 之後可以在這裡加入子彈發射、敵人生成、碰撞檢測等邏輯
    }

    // 處理玩家移動
    handlePlayerMovement() {
        this.player.setVelocity(0); // 重置速度

        const speed = 200; // 玩家移動速度
        
        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-speed);
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(speed);
        }

        if (this.cursors.up.isDown) {
            this.player.setVelocityY(-speed);
        } else if (this.cursors.down.isDown) {
            this.player.setVelocityY(speed);
        }
        
        // 如果按住 Shift 鍵，速度減半（模擬低速移動）
        if (this.cursors.shift.isDown) {
            this.player.body.velocity.scale(0.5); 
        }

        // 處理射擊
        if (this.keyZ.isDown) {
            // 這裡可以呼叫發射子彈的函式
            // console.log('Firing!'); 
        }
    }
}

// 遊戲配置
const config = {
    type: Phaser.AUTO, // 自動選擇 WebGL 或 Canvas
    width: 480,        // 經典 STG 遊戲的寬度
    height: 640,       // 經典 STG 遊戲的高度
    physics: {
        default: 'arcade', // 簡單且高效的街機物理引擎，適合 STG
        arcade: {
            // debug: true // 開啟後會顯示碰撞框
        }
    },
    scene: [MainScene] // 載入我們定義的場景
};

// 初始化遊戲
const game = new Phaser.Game(config);
