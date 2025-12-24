"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Payment = exports.BookingSeat = exports.Booking = exports.Show = exports.Seat = exports.Screen = exports.Theatre = exports.Movie = exports.User = exports.models = void 0;
const user_model_1 = require("./user.model");
Object.defineProperty(exports, "User", { enumerable: true, get: function () { return user_model_1.User; } });
const movie_model_1 = require("./movie.model");
Object.defineProperty(exports, "Movie", { enumerable: true, get: function () { return movie_model_1.Movie; } });
const theatre_model_1 = require("./theatre.model");
Object.defineProperty(exports, "Theatre", { enumerable: true, get: function () { return theatre_model_1.Theatre; } });
const screen_model_1 = require("./screen.model");
Object.defineProperty(exports, "Screen", { enumerable: true, get: function () { return screen_model_1.Screen; } });
const seat_model_1 = require("./seat.model");
Object.defineProperty(exports, "Seat", { enumerable: true, get: function () { return seat_model_1.Seat; } });
const show_model_1 = require("./show.model");
Object.defineProperty(exports, "Show", { enumerable: true, get: function () { return show_model_1.Show; } });
const booking_model_1 = require("./booking.model");
Object.defineProperty(exports, "Booking", { enumerable: true, get: function () { return booking_model_1.Booking; } });
const booking_seat_model_1 = require("./booking-seat.model");
Object.defineProperty(exports, "BookingSeat", { enumerable: true, get: function () { return booking_seat_model_1.BookingSeat; } });
const payment_model_1 = require("./payment.model");
Object.defineProperty(exports, "Payment", { enumerable: true, get: function () { return payment_model_1.Payment; } });
exports.models = [
    user_model_1.User,
    movie_model_1.Movie,
    theatre_model_1.Theatre,
    screen_model_1.Screen,
    seat_model_1.Seat,
    show_model_1.Show,
    booking_model_1.Booking,
    booking_seat_model_1.BookingSeat,
    payment_model_1.Payment,
];
//# sourceMappingURL=index.js.map