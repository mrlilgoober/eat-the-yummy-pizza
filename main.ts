sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    pizza.setPosition(randint(0, scene.screenWidth()), randint(0, scene.screenHeight()))
    info.startCountdown(3)
})
let pizza: Sprite = null
scene.setBackgroundColor(2)
let mySprite = sprites.create(img`
    5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
    1 1 1 1 1 1 1 5 1 1 1 1 1 1 1 5 
    1 1 1 f 1 1 1 5 1 1 1 f 1 1 1 5 
    1 1 1 1 1 1 1 5 1 1 1 1 1 1 1 5 
    1 1 1 1 1 1 1 5 1 1 1 1 1 1 1 5 
    1 1 1 1 1 1 1 5 1 1 1 1 1 1 1 5 
    5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
    5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
    5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
    5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
    5 5 5 f f f 5 5 5 5 5 5 5 5 5 5 
    5 5 5 f f f f f f f f f 5 5 5 5 
    5 5 5 f f f f f f f f 5 5 5 5 5 
    5 5 5 f f f 2 2 2 f 5 5 5 5 5 5 
    5 5 5 5 f f 2 2 2 5 5 5 5 5 5 5 
    5 5 5 5 5 5 2 2 2 5 5 5 5 5 5 5 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
pizza = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . d d d d d d d d d . . . . 
    . . d d 5 5 5 5 5 5 5 5 5 d . . 
    . d d 5 5 5 5 5 2 5 5 5 5 5 d . 
    . d 5 5 5 5 5 5 5 5 5 5 5 5 d . 
    . d 5 2 5 5 7 5 5 5 5 5 5 5 5 d 
    . d 5 5 5 5 5 5 2 5 5 5 5 7 5 d 
    . d 5 5 7 5 5 5 5 5 5 5 5 5 5 d 
    . d 5 5 5 5 5 5 5 5 7 5 5 5 5 . 
    . d 5 5 5 5 5 5 5 5 5 5 5 5 5 . 
    . d 5 7 5 5 5 5 5 7 5 5 5 5 d . 
    . d 5 5 5 5 2 5 5 5 5 2 5 5 . . 
    . d 5 5 5 5 5 5 5 5 5 5 5 d . . 
    . d 5 5 5 5 5 5 5 5 5 d d . . . 
    . . . d d d d d d d d . . . . . 
    `, SpriteKind.Food)
