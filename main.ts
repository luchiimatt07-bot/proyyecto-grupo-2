radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
})
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(67)
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("Sexting")
})
radio.setGroup(15)
basic.forever(function () {
	
})
