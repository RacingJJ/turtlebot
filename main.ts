
let acceleration = 0
let previousAcceleration = 0
let verticalAcceleration = 0

let crashDetected = false
let stuckDetected = false
let unusualMovement = false

let stillTime = 0
let crashCooldown = 0

// Detection thresholds
let crashThreshold = 1800
let verticalThreshold = 1400
let movementThreshold = 250

basic.showString("RJ")

basic.forever(function () {

    // Read accelerometer
    acceleration = input.acceleration(Dimension.Strength)
    verticalAcceleration = input.acceleration(Dimension.Z)

    // CRASH DETECTION
    if (acceleration > crashThreshold && crashCooldown == 0) {
        crashDetected = true
        crashCooldown = 15
        basic.showIcon(IconNames.Skull)
        serial.writeLine("CRASH_WARNING")
    }

    // UNUSUAL VERTICAL MOVEMENT
    if (Math.abs(verticalAcceleration) > verticalThreshold) {
        unusualMovement = true
        serial.writeLine("VERTICAL_MOVEMENT_WARNING")
    }

    // STUCK DETECTION
    if (acceleration < movementThreshold) {
        stillTime += 1
    } else {
        stillTime = 0
        stuckDetected = false
    }

    if (stillTime > 100) {
        stuckDetected = true
        serial.writeLine("POSSIBLY_STUCK")
        basic.showIcon(IconNames.No)
        stillTime = 0
    }

    // Cooldown
    if (crashCooldown > 0) {
        crashCooldown -= 1
    }

    // Status display
    if (!crashDetected && !stuckDetected && !unusualMovement) {
        basic.showIcon(IconNames.Happy)
    }

    previousAcceleration = acceleration

    basic.pause(50)
})
