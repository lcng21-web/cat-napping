let LOGGING = false
input.onButtonPressed(Button.A, function () {
    LOGGING = false
    LOGGING = !(LOGGING)
    if (LOGGING) {
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Nyan), music.PlaybackMode.UntilDone)
        basic.showIcon(IconNames.Target)
        basic.clearScreen()
    }
})
loops.everyInterval(60000, function () {
    if (LOGGING) {
        datalogger.log(
        datalogger.createCV("TEMP", input.temperature()),
        datalogger.createCV("LIGHT", input.lightLevel())
        )
    }
})
