radio.onReceivedNumber(function (receivedNumber) {
    if (Modus == 0) {
        basic.showNumber(receivedNumber)
        basic.pause(3000)
        basic.clearScreen()
        radio.sendNumber(receivedNumber)
    }
})
input.onPinTouchEvent(TouchPin.P1, input.buttonEventDown(), function () {
    if (Modus == 1) {
        if (Nachricht == 9) {
            Nachricht = 0
        } else {
            Nachricht += 1
        }
    }
})
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    if (Modus == 0) {
        Modus = 1
        basic.setLedColor(0xff0000)
    } else {
        basic.clearScreen()
        Modus = 0
        basic.setLedColor(0x00ff00)
    }
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    if (Modus == 1) {
        radio.sendNumber(Nachricht)
        Nachricht = 0
        basic.showIcon(IconNames.ArrowEast)
        basic.showNumber(Nachricht, 2000)
        basic.showNumber(Nachricht)
    }
})
let Nachricht = 0
let Modus = 0
radio.setGroup(1)
basic.setLedColor(0x00ff00)
Modus = 0
Nachricht = 0
basic.forever(function () {
    if (Modus == 1) {
        basic.showNumber(Nachricht)
    }
})
