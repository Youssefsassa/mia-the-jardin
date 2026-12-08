/* Mia Avis : réglages par défaut, connexion au Google Sheet, mode démo.
   Utilisé par index.html (formulaire client) et admin.html (espace gérant). */
(function () {
  'use strict';
  var cfg = window.AVIS_CONFIG || {};
  var DEMO = !cfg.apiUrl;

  var LOGO = { vb: '329 169 298 234', d: 'M 402.7 214.1 C 402.4 214.3 402.2 214.4 402.1 214.5 C 401.9 214.5 401.7 214.5 401.5 214.4 C 401.3 214.3 401.1 214 400.7 213.6 L 392.2 203.3 L 395.3 200.7 C 395.5 200.6 395.7 200.5 395.8 200.4 C 395.9 200.4 396 200.4 396.1 200.6 C 396.2 200.7 396.3 200.8 396.4 200.9 L 396.5 200.8 L 395.9 198.9 L 395.7 199 C 395.8 199.3 395.8 199.5 395.7 199.6 C 395.6 199.8 395.4 200 395.1 200.2 L 387.1 206.9 C 386.8 207.1 386.6 207.3 386.5 207.3 C 386.3 207.4 386.1 207.3 385.9 207.2 L 385.8 207.3 L 387.5 208.3 L 387.6 208.2 C 387.5 208.1 387.4 208 387.3 207.9 C 387.2 207.8 387.2 207.6 387.2 207.5 C 387.3 207.4 387.5 207.2 387.8 207 L 390.8 204.5 L 399.5 214.9 C 399.8 215.4 400 215.7 400 215.9 C 400 216.1 399.8 216.4 399.4 216.8 L 399.5 216.9 L 402.8 214.2 Z M 402.7 214.1  M 423.1 200.6 C 422.8 200.8 422.6 200.9 422.4 200.9 C 422.2 200.8 422.1 200.8 421.9 200.7 C 421.8 200.6 421.6 200.3 421.3 199.7 L 415.2 189.4 C 414.9 188.9 414.7 188.5 414.7 188.3 C 414.6 188.2 414.7 188 414.8 187.9 C 414.9 187.7 415 187.6 415.3 187.4 L 415.2 187.3 L 411.8 189.3 L 411.9 189.5 C 412.3 189.2 412.6 189.1 412.9 189.3 C 413.1 189.4 413.3 189.8 413.6 190.3 L 416.5 195.1 L 409.1 199.5 L 406 194.2 C 405.8 193.9 405.7 193.6 405.8 193.4 C 405.8 193.2 406 192.9 406.4 192.7 L 406.3 192.6 L 402.8 194.6 L 402.9 194.7 C 403.4 194.5 403.7 194.4 403.9 194.5 C 404.1 194.6 404.4 195 404.7 195.6 L 411.1 206.4 C 411.5 207.1 411.3 207.6 410.7 207.9 L 410.8 208.1 L 414.2 206 L 414.2 205.9 C 413.9 206.1 413.6 206.1 413.4 206.1 C 413.3 206.1 413.1 206 413 205.9 C 412.9 205.8 412.7 205.5 412.4 205 L 409.3 199.9 L 416.7 195.5 L 419.7 200.6 C 420.1 201.3 420.3 201.8 420.3 202 C 420.2 202.2 420 202.4 419.7 202.6 L 419.7 202.8 L 423.2 200.8 Z M 423.1 200.6  M 438.3 192.1 L 438.1 192.2 C 438.3 192.8 438.3 193.2 438.2 193.4 C 438.1 193.6 438 193.8 437.8 194 C 437.6 194.1 437 194.3 436.2 194.7 L 433.7 195.7 C 433.1 195.9 432.7 196 432.4 196 C 432.1 196.1 431.8 196 431.6 195.7 C 431.3 195.5 431.1 195 430.8 194.3 L 429 189.8 L 433.6 188 C 433.9 187.9 434.2 187.8 434.3 187.9 C 434.5 187.9 434.6 188 434.7 188.2 L 434.8 188.1 L 434.3 186.7 L 434.2 186.8 C 434.2 187 434.2 187.1 434.1 187.2 C 434 187.4 433.8 187.5 433.3 187.7 L 428.9 189.4 L 426.3 182.9 L 431.1 181 C 431.6 180.8 432 180.8 432.2 180.8 C 432.4 180.9 432.7 181.3 433.2 181.9 L 433.3 181.9 L 432.5 179.9 L 423.4 183.5 L 423.5 183.7 C 424 183.5 424.3 183.5 424.5 183.6 C 424.7 183.8 424.9 184.2 425.1 184.7 L 429.7 196.4 C 429.9 196.9 429.9 197.2 429.8 197.4 C 429.6 197.6 429.4 197.7 429.1 197.9 L 429.1 198 L 439.1 194.1 Z M 427 177.4 L 426.5 181.1 L 427 180.9 L 428.8 176.7 Z M 427 177.4  M 467 186.2 C 466.9 186.2 466.9 186.2 466.9 186.2 C 466.3 186.8 465.8 187.3 465.3 187.5 C 464.8 187.8 464.1 188 463.2 188.1 C 461.5 188.3 459.8 187.8 458.3 186.8 C 456.8 185.7 456 184.4 455.8 182.9 C 455.7 181.3 456.6 180.1 458.7 179.4 C 458.8 179.6 459.2 179.9 459.7 180.3 C 460.2 180.8 460.4 181 460.5 181 L 467 186.1 C 467 186.1 467 186.1 467 186.2 M 474.2 186.5 C 473.7 186.9 473.1 187.2 472.5 187.3 C 471.7 187.4 470.9 187.1 470.1 186.4 L 468.3 185 C 468.9 183.9 469.2 182.3 469.3 180.1 C 469.3 179.3 469.4 178.8 469.5 178.5 C 469.6 178.3 469.8 178.2 470.2 178.2 L 470.1 178 L 466.8 178.4 L 466.9 178.5 L 467.2 178.5 L 467.4 178.5 C 467.8 178.5 468.1 178.5 468.4 178.6 C 468.6 178.7 468.7 178.9 468.7 179.4 C 468.8 180 468.8 180.8 468.7 181.9 C 468.6 183 468.4 184 468 184.7 L 460.3 178.7 C 458.8 177.5 458 176.4 457.9 175.6 C 457.8 175.1 457.9 174.7 458.2 174.3 C 458.5 173.9 459 173.6 459.6 173.6 C 460.4 173.5 461.1 173.6 462 174 C 462.8 174.3 463.5 174.8 464.2 175.4 L 464.4 175.4 L 463.5 173.7 C 462.9 173.5 462.4 173.3 461.8 173.2 C 461.3 173 460.7 173 460 173.1 C 458.8 173.2 458 173.6 457.5 174.3 C 457 175 456.8 175.7 456.9 176.4 C 456.9 176.9 457.1 177.4 457.3 177.8 C 457.6 178.2 457.9 178.6 458.3 179.1 C 457.1 179.5 456.1 180.2 455.5 181.1 C 454.8 182.1 454.6 183.1 454.7 184.3 C 454.9 185.7 455.6 186.9 456.8 187.9 C 458 188.9 459.7 189.3 461.9 189.1 C 464.2 188.8 466.1 187.9 467.4 186.4 L 467.9 186.8 C 468 186.9 468.1 186.9 468.1 186.9 C 469.1 187.8 470.2 188.1 471.4 188 C 472.5 187.9 473.5 187.4 474.4 186.7 Z M 474.2 186.5  M 493.4 173 L 493.4 173.1 C 493.9 173.2 494.2 173.3 494.3 173.5 C 494.5 173.7 494.5 174.1 494.4 174.7 L 492.6 189 C 492.4 190.6 492 191.7 491.5 192.3 C 490.9 192.9 490.2 193.2 489.2 193 C 488.9 193 488.6 192.9 488.4 192.8 L 488.4 193 C 489 193.3 489.6 193.5 490.2 193.6 C 490.9 193.7 491.4 193.6 492 193.4 C 492.5 193.2 492.9 192.8 493.3 192.4 C 493.6 192 493.9 191.5 494.1 190.9 C 494.2 190.2 494.4 189.3 494.5 188.1 L 496.2 174.9 C 496.3 174.4 496.4 174.1 496.5 173.9 C 496.7 173.7 497 173.6 497.6 173.7 L 497.6 173.5 Z M 493.4 173  M 507.2 183.4 L 510.5 178.7 L 511.2 184.4 Z M 514.1 191.9 C 514 191.3 513.9 190.9 514 190.8 L 511.9 176.1 L 511.7 176 L 502.7 188.5 C 502.3 189 501.9 189.4 501.7 189.5 C 501.5 189.6 501.2 189.6 500.9 189.5 L 500.9 189.6 L 503.1 190.2 L 503.1 190.1 C 502.8 190 502.7 189.8 502.7 189.6 C 502.8 189.5 502.9 189.3 503.2 188.9 L 506.9 183.8 L 511.3 184.9 L 512.1 190.8 C 512.1 190.8 512.1 190.9 512.1 190.9 C 512.1 191 512.2 191 512.2 191.1 C 512.2 191.5 512.3 191.8 512.2 192 C 512.1 192.2 512 192.3 511.6 192.2 L 511.6 192.4 L 515.1 193.3 L 515.2 193.1 C 514.6 193 514.3 192.6 514.1 191.9  M 528 189.8 L 526.5 189.1 L 529.5 182.5 L 530.7 183 C 532.1 183.6 532.9 184.5 533.1 185.5 C 533.3 186.5 533.2 187.5 532.8 188.4 C 532.4 189.3 531.8 189.9 531 190.2 C 530.1 190.5 529.1 190.4 528 189.8 M 533.9 200.6 C 533.4 200.3 532.9 200 532.6 199.4 C 532.2 198.9 531.8 197.8 531.4 196.1 C 531.1 194.3 530.9 193.2 530.8 192.8 L 530.5 190.8 C 531.5 190.7 532.4 190.4 533.1 189.9 C 533.8 189.5 534.4 188.9 534.7 188.1 C 535 187.5 535.1 186.9 535 186.4 C 535 185.8 534.8 185.3 534.4 184.9 C 534 184.4 533.7 184 533.2 183.8 C 532.8 183.5 532 183.2 531 182.7 L 527 180.9 L 526.9 181 C 527.4 181.3 527.6 181.5 527.6 181.8 C 527.6 182.1 527.5 182.4 527.4 182.8 L 522.3 194.1 C 522 194.6 521.8 195 521.6 195.1 C 521.4 195.2 521.1 195.2 520.6 195 L 520.6 195.1 L 524.2 196.8 L 524.3 196.6 C 523.9 196.4 523.6 196.2 523.6 196 C 523.6 195.7 523.7 195.4 523.9 195 L 526.3 189.5 L 527.5 190 L 528.7 190.6 L 529.2 193.4 C 529.2 193.4 529.2 193.4 529.2 193.5 C 529.7 196.3 530.1 198.1 530.5 198.9 C 530.8 199.6 531.4 200.2 532.3 200.6 C 533.5 201.1 534.7 201.2 535.7 201 L 535.7 200.7 C 535 200.8 534.3 200.8 533.9 200.6  M 557 207 C 556 208.5 554.6 209.5 552.8 210 C 551 210.6 548.8 210 546.4 208.4 C 545.6 207.8 544.9 207.2 544.5 206.7 C 544.1 206.2 543.9 205.8 543.9 205.3 C 543.9 204.9 544.1 204.3 544.5 203.7 L 551.5 193.7 L 553.4 195.1 C 556.1 197 557.7 199 558.1 201.2 C 558.6 203.4 558.2 205.3 557 207 M 559.9 201.4 C 559.6 200.5 559.1 199.6 558.4 198.7 C 557.7 197.9 556.6 196.9 555.1 195.9 L 549.3 191.8 L 549.2 191.9 C 549.6 192.2 549.7 192.4 549.8 192.7 C 549.8 192.9 549.6 193.4 549.1 194.1 L 542.6 203.4 C 542.1 204 541.7 204.5 541.5 204.6 C 541.2 204.8 540.9 204.8 540.6 204.6 L 540.4 204.5 L 540.3 204.6 L 546.4 208.8 C 547.9 209.9 549.2 210.6 550.1 210.9 C 551 211.1 552 211.2 553.1 211 C 554.3 210.8 555.3 210.4 556.3 209.8 C 557.4 209.2 558.2 208.4 558.9 207.4 C 559.5 206.5 559.9 205.5 560.1 204.4 C 560.3 203.4 560.2 202.4 559.9 201.4  M 569.4 207.1 L 569.3 207.2 C 569.7 207.5 569.8 207.8 569.8 208.1 C 569.7 208.4 569.5 208.8 569 209.3 L 560.9 218 C 560.4 218.5 560 218.8 559.8 218.9 C 559.6 218.9 559.3 218.8 558.9 218.4 L 558.8 218.6 L 561.8 221.4 L 561.9 221.3 C 561.7 221 561.5 220.8 561.4 220.6 C 561.4 220.4 561.4 220.3 561.5 220.1 C 561.5 220 561.8 219.7 562.2 219.2 L 570.4 210.4 C 570.8 210 571.1 209.7 571.2 209.6 C 571.4 209.6 571.6 209.6 571.8 209.7 C 572 209.8 572.2 209.9 572.4 210.1 L 572.5 209.9 Z M 569.4 207.1  M 586.8 225.8 L 586.7 225.9 C 586.9 226.2 587 226.5 587 226.7 C 587.1 227 586.8 227.3 586.4 227.6 L 577.9 234.6 L 580.1 217.7 L 578.2 215.4 L 578.1 215.5 C 578.7 216.2 578.9 216.8 578.6 217.4 C 578.3 218 577.8 218.6 577.1 219.1 L 568.9 225.9 C 568.4 226.3 568 226.5 567.7 226.6 C 567.5 226.6 567.2 226.4 566.9 226 L 566.8 226.1 L 568.7 228.4 L 568.8 228.3 C 568.6 227.9 568.4 227.7 568.4 227.6 C 568.4 227.4 568.5 227.3 568.6 227.1 C 568.7 227 568.8 226.8 569.1 226.6 L 578.1 219.2 L 575.7 237.3 L 586.7 228.2 C 587.1 227.9 587.5 227.7 587.8 227.7 C 588 227.8 588.3 227.9 588.6 228.3 L 588.7 228.2 Z M 586.8 225.8  M 475.9 225.9 L 454.1 225.9 L 406.3 338.1 C 384.8 282.5 366.7 281.9 352.9 225.9 L 333 225.9 C 335.3 227.1 337.3 228.1 338.7 230.8 C 339.9 233.4 340.7 237.7 340.7 245 L 340.7 372.2 C 340.7 386.8 337.7 389 333 391.2 L 351.9 391.2 C 349.5 390.2 347.6 389 346.4 386.4 C 345 383.7 344.2 379.5 344.2 372.2 L 344.2 247.4 C 357.8 291.4 380.1 299.4 399.4 360 L 454.1 234.6 L 454.1 372.2 C 454.1 386.8 450.9 389 446.4 391.2 L 475.9 391.2 C 473.6 390.2 471.6 389 470.2 386.4 C 469 383.7 468.3 379.5 468.3 372.2 L 468.3 245 C 468.3 230.4 471.2 228.1 475.9 225.9  M 510.2 386.4 C 508.8 383.6 508 379.3 508 372 L 508 283.1 C 505.3 281.7 502.7 279.4 500.7 276.9 L 486.1 281.5 C 486.1 281.5 493.8 281.5 493.8 289 L 493.8 372 C 493.8 386.8 490.8 389 486.1 391.2 L 515.6 391.2 C 513.3 390.1 511.3 389 510.2 386.4  M 600.5 302.3 C 599.4 307.8 594.5 310.6 589.5 312.6 L 589.5 312.6 C 588.9 312.8 588.2 313.1 587.6 313.3 C 581.9 301.7 572.2 293.2 559.8 289 C 556.7 287.9 553.5 287 550.4 286.2 C 550.4 286.2 550.4 286.1 550.5 286.1 C 550.5 286.1 550.5 286.1 550.5 286.1 C 554.1 282.6 559.8 279.8 564.4 278.6 C 574 276.7 584.6 276.7 592.4 283.1 C 597.8 287.5 601.9 295.6 600.5 302.3 M 591.8 341.5 C 592.3 359.3 583.1 381.8 562.3 381.2 C 534.9 380.5 537.5 344.2 555.1 331.6 C 563.8 324.7 575.2 320.2 585.8 316.7 C 589.1 323.5 591.4 331.7 591.8 341.5 M 623.4 389.9 C 621 389.1 619.3 387.5 617.9 385.2 C 616.5 383 615.7 378.1 615.7 370.8 L 615.7 311.4 C 615.7 300.6 612.2 291.5 605.3 284.2 C 598.1 276.9 587.7 273.4 573.7 273.4 C 564 273.4 556.2 275.1 550.1 278.5 C 548 279.6 547.1 280 545.5 281.1 C 545.4 281.2 545.3 281.3 545.2 281.3 L 545.2 281.3 C 543.9 282.2 542.2 283.4 541.7 283.8 C 541.6 283.8 541.6 283.9 541.6 283.9 C 541.4 284 541.3 284.1 541.1 284.3 C 538.8 283.8 536.4 283.4 534.1 283 C 527.7 281.9 521.4 281.3 515.7 278.3 C 510.8 275.8 506.3 271.8 505.1 266.4 C 510.6 264.1 514.8 259 515.5 252.7 L 517.4 234.5 C 514.9 234.1 512.4 234.3 510.1 235 C 508 235.7 506.1 236.7 504.4 238 C 501.7 240.2 499.7 243.1 498.8 246.6 C 498.5 247.4 498.4 248.3 498.3 249.2 L 498 252 C 496.5 249.5 494.4 247.7 491.8 246.7 C 490.3 246.1 488.7 245.8 487 245.8 C 485.1 245.8 483.3 246.2 481.6 247 L 487 259.8 C 488.7 263.9 492.3 266.6 496.3 267.4 C 496.5 267.4 496.7 267.4 497 267.5 C 497.3 267.5 497.7 267.6 498 267.6 L 498.3 267.6 C 498.6 267.6 499 267.6 499.3 267.6 C 499.4 267.6 499.5 267.6 499.6 267.6 C 502.6 275.2 509.8 280.1 517.3 282.8 C 524.1 285.2 531.3 285.6 538.3 286.7 C 534 290.9 529.9 296.5 528.2 300.2 C 531.6 302.4 537.6 305.8 541 308.3 C 542.5 299.8 544.4 293.8 548.3 288.6 C 564.2 291.8 577.9 299.3 584.8 314.3 L 583.4 314.7 L 582.8 314.9 C 564.5 321 542.4 326.8 530.5 343.2 C 520.3 358.9 524.3 380.1 541.9 388.3 C 567.7 398.9 589.3 377.8 593.7 351.7 C 595.7 342.1 593.8 328.8 590.4 319.7 C 590.1 318.9 589.8 318.2 589.5 317.5 C 589.5 317.4 589.4 317.3 589.4 317.2 C 589.2 316.7 588.9 316.2 588.7 315.7 C 594.1 314.1 598.6 311.8 601.5 309.6 L 601.5 389.9 Z M 623.4 389.9 ' };

  var DEFAULTS = {
    name: 'Mia Thé & Jardin',
    logo: '',
    primary: '#50362B',
    background: '#F5EFED',
    googleUrl: '',
    style: 'stars',
    threshold: 3,
    askCommentPositive: true,
    contactCall: true,
    contactWhatsapp: true,
    labels: ['Très déçu', 'Déçu', 'Moyen', 'Bien', 'Excellent'],
    reasons: ['Attente', 'Service', 'Qualité des plats', 'Boissons', 'Prix', 'Propreté', 'Ambiance', 'Autre'],
    texts: {
      question: 'Comment s’est passé votre moment chez Mia ?',
      questionHint: 'Touchez une note, cela prend 30 secondes.',
      posTitle: 'Merci, cela nous fait très plaisir !',
      googleHint: 'Votre avis sur Google aide beaucoup notre maison. Cela prend moins d’une minute.',
      googleButton: 'Laisser un avis sur Google',
      posComment: 'Un petit mot pour l’équipe ? (facultatif)',
      negTitle: 'Nous sommes désolés que votre visite n’ait pas été parfaite.',
      negText: 'Aidez-nous à comprendre ce qui n’a pas été.',
      reasonsLabel: 'Ce qui n’a pas été',
      negComment: 'Racontez-nous (facultatif)',
      contactQuestion: 'Souhaitez-vous qu’un responsable vous contacte ?',
      consent: 'J’accepte d’être contacté(e) au sujet de ma visite. Mon numéro ne sera utilisé que pour cela.',
      thanksTitle: 'Merci pour votre avis',
      thanksText: 'Votre retour aide toute l’équipe à s’améliorer.',
      thanksContact: 'Notre responsable vous contactera très bientôt.',
      googleSmall: 'Vous pouvez aussi partager votre avis sur Google.'
    },
    alertEmails: '',
    alertOnContact: true,
    weeklySummary: true
  };
  var PRIVATE_KEYS = ['alertEmails', 'alertOnContact', 'weeklySummary'];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function merge(stored) {
    var s = clone(DEFAULTS);
    stored = stored || {};
    Object.keys(DEFAULTS).forEach(function (k) {
      if (!(k in stored) || stored[k] === null || stored[k] === undefined) return;
      if (k === 'texts') { Object.keys(s.texts).forEach(function (t) { if (typeof stored.texts[t] === 'string') s.texts[t] = stored.texts[t]; }); }
      else s[k] = stored[k];
    });
    if (!Array.isArray(s.labels) || s.labels.length !== 5) s.labels = clone(DEFAULTS.labels);
    return s;
  }

  /* ---------- couleurs ---------- */
  function lum(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return 0;
    var n = parseInt(m[1], 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
  }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function onColor(hex) { return contrast(hex, '#FFFFFF') >= contrast(hex, '#1E1512') ? '#FFFFFF' : '#1E1512'; }
  function applyTheme(s, root) {
    root = root || document.documentElement;
    var dark = lum(s.background) < .2;
    root.style.setProperty('--brand', s.primary);
    root.style.setProperty('--on-brand', onColor(s.primary));
    root.style.setProperty('--bg', s.background);
    root.style.setProperty('--ink', dark ? '#F5ECEA' : '#241813');
    root.style.setProperty('--mute', dark ? 'rgba(245,236,234,.78)' : 'rgba(36,24,19,.72)');
    root.style.setProperty('--line', dark ? 'rgba(245,236,234,.28)' : 'rgba(36,24,19,.2)');
    root.style.setProperty('--card', dark ? 'rgba(255,255,255,.06)' : '#FFFFFF');
    root.style.colorScheme = dark ? 'dark' : 'light';
    var meta = document.querySelector('meta[name=theme-color]'); if (meta) meta.content = s.primary;
  }

  /* ---------- logo ---------- */
  function logoNode(s, label) {
    if (s.logo && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s.logo)) {
      var img = document.createElement('img'); img.src = s.logo; img.alt = label || s.name; img.className = 'logo-img'; return img;
    }
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    svg.setAttribute('viewBox', LOGO.vb); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label || s.name); svg.setAttribute('class', 'logo-svg');
    p.setAttribute('d', LOGO.d); p.setAttribute('fill', 'currentColor'); svg.appendChild(p); return svg;
  }

  /* ---------- validation (le serveur refait les mêmes contrôles) ---------- */
  function cleanPhone(p) { return String(p || '').replace(/[^\d+]/g, ''); }
  function validPhone(p) { var d = cleanPhone(p); return /^\+?\d{8,15}$/.test(d); }
  function waLink(p) {
    var d = cleanPhone(p);
    if (d.indexOf('+') === 0) d = d.slice(1);
    else if (d.indexOf('00') === 0) d = d.slice(2);
    else if (/^0[5-7]\d{8}$/.test(d)) d = '212' + d.slice(1);
    return 'https://wa.me/' + d;
  }

  /* ---------- stockage local sûr ---------- */
  var store = {
    get: function (k, f) { try { var v = localStorage.getItem(k); return v === null ? f : JSON.parse(v); } catch (e) { return f; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };

  /* ---------- mode démo : même API, données dans ce navigateur ---------- */
  var Demo = {
    settings: function () { return merge(store.get('avisDemo.settings', {})); },
    rows: function () {
      var r = store.get('avisDemo.rows', null);
      if (!r) { r = demoSamples(); store.set('avisDemo.rows', r); }
      return r;
    },
    save: function (rows) { store.set('avisDemo.rows', rows); },
    upsert: function (d) {
      var rows = Demo.rows(), row = rows.find(function (x) { return x.id === d.id; });
      if (!row) { row = { id: d.id, date: new Date().toISOString(), table: d.table || '', source: d.source || '', rating: d.rating, reasons: [], comment: '', name: '', phone: '', contact: 'none', consent: false, status: '', note: '', alerted: '' }; rows.unshift(row); }
      return { rows: rows, row: row };
    },
    call: function (action, p) {
      var s = Demo.settings();
      if (action === 'settings') return { ok: true, settings: s };
      if (action === 'rate') {
        var u = Demo.upsert(p); u.row.rating = p.rating; u.row.status = p.rating <= s.threshold ? 'Nouveau' : 'OK'; Demo.save(u.rows); return { ok: true };
      }
      if (action === 'finish') {
        var f = Demo.upsert(p), r = f.row;
        r.rating = p.rating; r.reasons = p.reasons || []; r.comment = p.comment || ''; r.contact = p.contact || 'none';
        r.consent = !!p.consent; r.name = r.consent ? (p.name || '') : ''; r.phone = r.consent ? (p.phone || '') : '';
        var needs = r.rating <= s.threshold || (r.contact !== 'none' && r.phone);
        if (r.status !== 'Contacté' && r.status !== 'Résolu') r.status = needs ? 'Nouveau' : 'OK';
        if (needs && !r.alerted) r.alerted = new Date().toISOString();
        Demo.save(f.rows); return { ok: true };
      }
      if (action === 'admin') {
        if (String(p.pin) !== String(store.get('avisDemo.pin', '1234'))) return { ok: false, code: 'pin', error: 'Code PIN incorrect.' };
        if (p.op === 'load') return { ok: true, settings: s, telegram: store.get('avisDemo.tg', { configured: false, chatId: '' }), responses: Demo.rows(), sheetUrl: '' };
        if (p.op === 'saveSettings') {
          store.set('avisDemo.settings', p.settings);
          if (p.telegram) store.set('avisDemo.tg', { configured: !!(p.telegram.token || store.get('avisDemo.tg', {}).configured) && !p.telegram.clear, chatId: p.telegram.chatId || '' });
          return { ok: true, settings: merge(p.settings) };
        }
        if (p.op === 'setStatus') {
          var rows = Demo.rows(), x = rows.find(function (y) { return y.id === p.id; });
          if (x) { if (p.status) x.status = p.status; if (typeof p.note === 'string') x.note = p.note; Demo.save(rows); }
          return { ok: true };
        }
        if (p.op === 'changePin') { store.set('avisDemo.pin', String(p.newPin)); return { ok: true }; }
        if (p.op === 'testAlert') return { ok: true, sent: ['démo : aucune alerte réelle n’est envoyée'] };
        if (p.op === 'clearDemo') { store.set('avisDemo.rows', []); return { ok: true }; }
      }
      return { ok: false, error: 'Action inconnue' };
    }
  };
  function demoSamples() {
    var now = Date.now(), h = 3600e3;
    function d(x) { return new Date(now - x).toISOString(); }
    return [
      { id: 'ex1', date: d(.6 * h), table: '7', source: 'table', rating: 2, reasons: ['Attente', 'Service'], comment: 'Personne n’est venu prendre la commande pendant 20 minutes.', name: 'Salma', phone: '0661234567', contact: 'whatsapp', consent: true, status: 'Nouveau', note: '', alerted: d(.6 * h), sample: true },
      { id: 'ex2', date: d(2 * h), table: '3', source: 'addition', rating: 5, reasons: [], comment: 'Le brunch à la Mia est parfait.', name: '', phone: '', contact: 'none', consent: false, status: 'OK', note: '', alerted: '', sample: true },
      { id: 'ex3', date: d(5 * h), table: '12', source: 'addition', rating: 4, reasons: [], comment: '', name: '', phone: '', contact: 'none', consent: false, status: 'OK', note: '', alerted: '', sample: true },
      { id: 'ex4', date: d(26 * h), table: '5', source: 'addition', rating: 3, reasons: ['Prix'], comment: 'Bon mais un peu cher pour la taille.', name: '', phone: '', contact: 'none', consent: false, status: 'Nouveau', note: '', alerted: d(26 * h), sample: true },
      { id: 'ex5', date: d(50 * h), table: '2', source: 'table', rating: 1, reasons: ['Qualité des plats'], comment: 'Crêpe froide.', name: 'Youssef', phone: '0612345678', contact: 'call', consent: true, status: 'Résolu', note: 'Appelé, café offert à la prochaine visite.', alerted: d(50 * h), sample: true },
      { id: 'ex6', date: d(74 * h), table: '9', source: 'menu', rating: 5, reasons: [], comment: 'Très belle terrasse.', name: '', phone: '', contact: 'none', consent: false, status: 'OK', note: '', alerted: '', sample: true },
      { id: 'ex7', date: d(140 * h), table: '4', source: 'addition', rating: 5, reasons: [], comment: '', name: '', phone: '', contact: 'none', consent: false, status: 'OK', note: '', alerted: '', sample: true }
    ];
  }

  /* ---------- API ---------- */
  function call(action, payload) {
    payload = payload || {};
    if (DEMO) return new Promise(function (res, rej) { setTimeout(function () { var r = Demo.call(action, payload); r.ok ? res(r) : rej(Object.assign(new Error(r.error), { code: r.code })); }, 250); });
    var body = JSON.stringify(Object.assign({ action: action }, payload));
    return fetch(cfg.apiUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw Object.assign(new Error(j.error || 'Erreur'), { code: j.code }); return j; });
  }
  function beacon(action, payload) {
    if (DEMO) { Demo.call(action, payload); return true; }
    var body = JSON.stringify(Object.assign({ action: action }, payload));
    try { if (navigator.sendBeacon && navigator.sendBeacon(cfg.apiUrl, new Blob([body], { type: 'text/plain;charset=utf-8' }))) return true; } catch (e) { }
    fetch(cfg.apiUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, keepalive: true }).catch(function () { });
    return true;
  }
  function loadSettings() {
    var cached = store.get('avis.settings', null);
    if (DEMO) return Promise.resolve(Demo.settings());
    return fetch(cfg.apiUrl + '?action=settings').then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error); store.set('avis.settings', j.settings); return merge(j.settings); })
      .catch(function () { return merge(cached); });
  }
  function cachedSettings() { return merge(DEMO ? Demo.settings() : store.get('avis.settings', null)); }
  function uid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  window.Avis = {
    DEMO: DEMO, DEFAULTS: DEFAULTS, PRIVATE_KEYS: PRIVATE_KEYS, LOGO: LOGO,
    merge: merge, clone: clone, applyTheme: applyTheme, onColor: onColor, contrast: contrast, logoNode: logoNode,
    call: call, beacon: beacon, loadSettings: loadSettings, cachedSettings: cachedSettings,
    validPhone: validPhone, cleanPhone: cleanPhone, waLink: waLink, store: store, uid: uid
  };
})();
