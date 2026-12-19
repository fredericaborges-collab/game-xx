/*  =================================================================
    --------------------- JS: DO ZERO AO JOGO! ----------------------
    =================================================================
*/

//FREDERICA


Game.createGame();
Game.createBackground("stars")



//  ==================================================  CREATE THINGS
//  DECLARE VARIABLES  ----------------------------------------------

let player;


let coins = newList();

let enemy;




//  START FUNCTION  -------------------------------------------------

let start = function () { }


loop(5, function () {
  coins.add(Draw.circle({ radius: 10, color: "yellow", position: "random" }))
})

player = Draw.image("sprites/characters/ghosts/blinky/blinky.png", { position: "center", width: 40 });
player.lives = 3;
player.move = function (x, y) {

  if (player.staysOnScreenX(player.x + x)) {
    player.x = player.x + x;
  }

  if (player.staysOnScreenY(player.y + y)) {
    player.y = player.y + y;
  }
}




enemy = Draw.square({ x: 500, y: 50, color: "red" })
enemy.speedX = 2
enemy.speedY = 2


let touchEnemy = function () {
  if (!player.isBlinking()) {
    if (player.isTouching(enemy)) {
      player.loseLife();
      player.blink(1000);
      if (player.lives < 1) {
        Game.gameOver("GAME OVER");
      }
    }
  }
}



//  ==================================================  WRITE RECIPES
//  YOUR FUNCTIONS  -------------------------------------------------

let catchCoin = function () {

  if (player.isTouching(coins)) {
    player.addScore(1)
    player.getTouching(coins).getNewPosition()
    enemy.speedX = enemy.speedX * 1.1
    enemy.speedY = enemy.speedY * 1.1
  }

}

let bounceEnemy = function () {
  if (enemy.isOnWallY(enemy.y + enemy.speedY)) {
    enemy.speedY = -enemy.speedY
  }
  if (enemy.isOnWallX(enemy.x + enemy.speedX)) {
    enemy.speedX = -enemy.speedX
  }
}



//  ====================================================  USE RECIPES
//  RUN FUNCTION  ---------------------------------------------------
let run = function () {
  catchCoin()
  bounceEnemy()
  touchEnemy()

};




//  KEYBOARD FUNCTION  ----------------------------------------------

Keyboard.onHold({
  left: function () {
    player.move(-10, 0)
    player.flipX = false
  },
  right: function () {
    player.flipX = true;
    player.move(10, 0)
  },
  up: function () {
    player.move(0, -10)
  },
  down: function () {
    player.move(0, 10)
  },
  enter:
    function () {
      if (Game.isGameOver) {
        Game.restart()
      }
    }
})






//  ------------------------ DONT CHANGE THIS -----------------------
Game.startGame(start);
Game.onUpdate(run);