/**
 * ACALME-SE — FT.GRAFIIA
 * Estúdio contemplativo de pintura: SVG + canvas, sem dependências externas.
 */

(() => {
    'use strict';

    const svg = document.getElementById('coloringSVG');
    const canvas = document.getElementById('brushCanvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const stage = document.getElementById('drawingStage');
    const palette = document.getElementById('palette');
    const climateTabs = document.getElementById('climateTabs');
    const drawingSelector = document.getElementById('drawingSelector');
    const activeDrawingLabel = document.getElementById('activeDrawingLabel');
    const workStatus = document.getElementById('workStatus');
    const historyLabel = document.getElementById('historyLabel');
    const selectedColorName = document.getElementById('selectedColorName');
    const surfaceLabel = document.getElementById('surfaceLabel');
    const exportDialog = document.getElementById('exportDialog');
    const exportForm = document.getElementById('exportForm');

    const paintable = (tag, attrs, content = '') =>
        `<${tag} class="colorable" data-paintable="true" style="fill:var(--region-fill)" ${attrs}>${content}</${tag}>`;
    const detail = (tag, attrs, content = '') =>
        `<${tag} class="detail-line" ${attrs}>${content}</${tag}>`;
    const scene = (content) => `<rect class="scene-surface" x="0" y="0" width="1000" height="760"/>${content}`;

    const drawings = {
        arvore: {
            name: 'Árvore', icon: 'bi bi-tree', label: 'Árvore — raízes do silêncio',
            svg: scene(`
                ${paintable('path', 'd="M0 585 Q180 548 358 574 T690 566 T1000 580 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M420 760 C430 672 425 575 440 487 C446 451 460 420 480 392 C498 418 510 449 510 493 C510 578 534 675 557 760 Z" stroke-width="8"')}
                ${paintable('path', 'd="M457 492 C419 445 367 407 291 374 L313 341 C386 369 443 407 486 451 Z" stroke-width="7"')}
                ${paintable('path', 'd="M493 456 C545 407 612 365 704 334 L728 369 C633 402 566 447 516 495 Z" stroke-width="7"')}
                ${paintable('path', 'd="M471 420 C444 360 429 286 439 211 C444 174 462 151 486 150 C511 150 528 177 526 216 C520 293 506 360 491 426 Z" stroke-width="7"')}
                ${paintable('path', 'd="M436 351 C382 333 325 301 278 256 C252 231 252 198 273 177 C294 155 328 162 355 188 C398 231 428 281 454 337 Z" stroke-width="6"')}
                ${paintable('path', 'd="M522 349 C579 330 647 296 700 249 C727 225 728 192 707 171 C684 148 651 158 623 185 C579 226 548 278 504 337 Z" stroke-width="6"')}
                ${paintable('path', 'd="M424 287 C387 250 368 211 377 179 C386 148 414 137 437 153 C459 169 466 204 456 242 Z" stroke-width="5"')}
                ${paintable('path', 'd="M548 285 C589 248 610 207 602 176 C594 146 566 137 543 154 C520 171 513 205 522 243 Z" stroke-width="5"')}
                ${paintable('path', 'd="M454 730 Q401 687 342 679 L357 649 Q420 655 482 699 Z" stroke-width="6"')}
                ${paintable('path', 'd="M510 710 Q570 668 654 660 L673 689 Q587 699 528 740 Z" stroke-width="6"')}
                ${detail('path', 'd="M466 442 Q487 482 470 535 T487 642 M499 442 Q479 500 500 560 T511 684 M450 236 Q480 256 513 231 M303 216 Q337 232 370 216 M634 215 Q668 229 700 207" stroke-width="5"')}
                ${detail('path', 'd="M75 617 Q142 594 208 613 M776 610 Q850 589 925 608 M201 694 l34 -8 M716 687 l40 5" stroke-width="4"')}
            `)
        },
        lago: {
            name: 'Lago', icon: 'bi bi-water', label: 'Lago — espelho do céu',
            svg: scene(`
                ${paintable('path', 'd="M0 0 H1000 V292 Q872 265 758 294 T512 278 T261 296 T0 276 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 315 L126 211 L225 286 L359 170 L506 291 L637 205 L786 300 L900 224 L1000 292 L1000 384 Q835 365 680 382 T360 374 T0 391 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 388 Q170 365 338 386 T678 379 T1000 389 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 535 Q170 500 338 527 T674 515 T1000 532 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 670 Q185 632 374 660 T707 648 T1000 670 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M82 382 C89 331 104 285 125 250 C149 291 153 342 139 394 Z" stroke-width="5"')}
                ${paintable('path', 'd="M119 395 C143 344 170 309 199 282 C201 335 181 382 143 414 Z" stroke-width="5"')}
                ${paintable('path', 'd="M865 405 C884 346 910 303 940 267 C960 321 952 373 920 415 Z" stroke-width="5"')}
                ${paintable('path', 'd="M915 405 C944 354 970 322 1000 305 L1000 428 Z" stroke-width="5"')}
                ${paintable('path', 'd="M676 128 Q728 83 785 125 Q843 88 900 136 Q930 160 912 197 L670 197 Q650 164 676 128 Z" stroke-width="5"')}
                ${paintable('path', 'd="M126 135 Q181 94 235 136 Q279 107 325 153 Q350 177 331 211 L120 211 Q103 174 126 135 Z" stroke-width="5"')}
                ${detail('path', 'd="M41 430 Q170 410 296 430 M376 461 Q500 440 634 460 M713 428 Q837 406 963 428 M166 541 Q284 519 411 539 M548 578 Q675 555 805 575 M81 403 Q151 394 218 403" stroke-width="5"')}
                ${detail('path', 'd="M101 394 l-21 37 m59 -37 l22 39 M934 411 l-22 39 m55 -43 l22 36" stroke-width="3"')}
            `)
        },
        ceu: {
            name: 'Céu', icon: 'bi bi-cloud-sun', label: 'Céu — o espaço entre as coisas',
            svg: scene(`
                ${paintable('path', 'd="M0 0 H1000 V525 Q822 493 662 514 T330 503 T0 533 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 525 Q158 468 309 503 T620 490 T1000 474 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 650 Q170 607 352 638 T694 625 T1000 642 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M88 227 C72 176 118 140 171 157 C190 98 277 82 315 140 C367 115 429 150 423 204 C420 235 395 253 359 257 L124 257 C103 252 90 243 88 227 Z" stroke-width="6"')}
                ${paintable('path', 'd="M567 334 C553 288 590 254 639 260 C654 207 727 193 764 241 C814 215 881 249 879 303 C877 336 850 356 812 360 L607 360 C586 355 571 349 567 334 Z" stroke-width="6"')}
                ${paintable('path', 'd="M730 111 C730 72 758 45 793 45 C831 45 856 75 856 113 C856 157 817 191 793 211 C767 190 730 157 730 111 Z" stroke-width="6"')}
                ${paintable('path', 'd="M780 45 L780 12 L806 12 L806 45 M741 72 L713 46 L730 29 L758 57 M843 72 L871 46 L854 29 L826 57 M730 116 L688 116 L688 91 L730 91 M856 116 L898 116 L898 91 L856 91" stroke-width="6"')}
                ${detail('path', 'd="M119 200 Q158 185 195 200 M226 186 Q262 172 299 186 M625 302 Q664 286 704 302 M742 289 Q779 274 818 291 M148 566 Q246 541 335 557 M777 543 Q867 520 948 540" stroke-width="4"')}
                ${detail('path', 'd="M493 94 Q515 76 538 94 Q560 76 583 94 M365 348 Q392 325 420 348" stroke-width="4"')}
            `)
        },
        igreja: {
            name: 'Igreja', icon: 'bi bi-building', label: 'Igreja — pedra, sino e memória',
            svg: scene(`
                ${paintable('path', 'd="M0 625 Q204 587 408 615 T1000 608 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M238 611 L251 327 L344 327 L356 611 Z" stroke-width="7"')}
                ${paintable('path', 'd="M654 611 L666 327 L759 327 L775 611 Z" stroke-width="7"')}
                ${paintable('path', 'd="M226 329 L297 205 L368 329 Z" stroke-width="7"')}
                ${paintable('path', 'd="M645 329 L713 205 L783 329 Z" stroke-width="7"')}
                ${paintable('path', 'd="M299 611 L299 354 L701 354 L701 611 Z" stroke-width="8"')}
                ${paintable('path', 'd="M278 354 L722 354 L685 299 L315 299 Z" stroke-width="7"')}
                ${paintable('path', 'd="M379 611 L379 516 Q500 403 621 516 L621 611 Z" stroke-width="7"')}
                ${paintable('path', 'd="M440 611 L440 510 Q500 454 560 510 L560 611 Z" stroke-width="6"')}
                ${paintable('path', 'd="M270 434 Q311 390 352 434 L344 494 L278 494 Z" stroke-width="6"')}
                ${paintable('path', 'd="M648 434 Q688 390 729 434 L721 494 L656 494 Z" stroke-width="6"')}
                ${paintable('path', 'd="M465 284 Q500 244 535 284 L525 318 L475 318 Z" stroke-width="6"')}
                ${paintable('path', 'd="M484 211 H516 V165 H484 Z" stroke-width="5"')}
                ${paintable('path', 'd="M463 166 L500 111 L537 166 Z" stroke-width="6"')}
                ${paintable('path', 'd="M500 113 V66 M476 90 H524" stroke-width="6"')}
                ${paintable('path', 'd="M325 617 H675 L707 659 H293 Z" stroke-width="5"')}
                ${paintable('path', 'd="M276 672 H724 L752 710 H248 Z" stroke-width="5"')}
                ${detail('path', 'd="M294 340 L288 568 M724 340 L733 568 M411 369 V456 M589 369 V456 M480 284 H520" stroke-width="4"')}
                ${detail('path', 'd="M112 648 l27 -24 l27 24 M840 640 l28 -26 l28 26" stroke-width="5"')}
            `)
        },
        aves: {
            name: 'Aves', icon: 'bi bi-feather', label: 'Aves — quando o horizonte chama',
            svg: scene(`
                ${paintable('path', 'd="M0 0 H1000 V475 Q820 444 657 464 T323 452 T0 488 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 480 Q156 430 315 464 T630 448 T1000 430 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 594 Q173 548 354 578 T704 564 T1000 583 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M122 151 C112 115 134 83 168 82 C203 81 222 113 212 149 C203 181 176 204 154 222 C139 204 127 180 122 151 Z" stroke-width="5"')}
                ${paintable('path', 'd="M131 145 Q77 127 36 87 Q91 83 151 111 L168 133 Z" stroke-width="5"')}
                ${paintable('path', 'd="M199 143 Q253 122 293 79 Q238 84 180 112 L162 133 Z" stroke-width="5"')}
                ${paintable('path', 'd="M414 241 C407 212 426 188 452 188 C479 188 497 213 490 242 C483 269 461 291 445 305 C431 288 419 267 414 241 Z" stroke-width="5"')}
                ${paintable('path', 'd="M423 236 Q379 221 345 184 Q390 185 439 211 L451 228 Z" stroke-width="5"')}
                ${paintable('path', 'd="M480 236 Q523 219 559 180 Q515 182 469 210 L456 228 Z" stroke-width="5"')}
                ${paintable('path', 'd="M713 131 C707 107 722 87 744 87 C766 87 780 106 774 130 C768 151 751 169 736 181 C725 166 716 148 713 131 Z" stroke-width="4"')}
                ${paintable('path', 'd="M720 126 Q681 113 654 84 Q692 87 730 108 L741 119 Z" stroke-width="4"')}
                ${paintable('path', 'd="M766 126 Q804 113 829 82 Q793 86 756 108 L746 119 Z" stroke-width="4"')}
                ${paintable('path', 'd="M817 445 C839 403 851 363 854 319 C884 350 897 397 887 449 Z" stroke-width="5"')}
                ${paintable('path', 'd="M859 432 C884 392 910 359 941 342 C941 386 918 426 879 454 Z" stroke-width="5"')}
                ${detail('path', 'd="M60 543 Q126 512 190 534 M235 511 Q294 487 350 511 M700 518 Q773 491 844 513 M119 653 l-22 43 M151 646 l-6 51 M906 644 l-20 50 M941 647 l8 46" stroke-width="4"')}
            `)
        },
        canhao: {
            name: 'Canhão', icon: 'bi bi-shield', label: 'Canhão — ferro que guarda histórias',
            svg: scene(`
                ${paintable('path', 'd="M0 596 Q170 551 350 580 T690 568 T1000 590 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M190 594 L274 522 H584 L662 594 L626 648 H224 Z" stroke-width="7"')}
                ${paintable('path', 'd="M244 523 L302 468 H553 L611 523 L578 559 H276 Z" stroke-width="7"')}
                ${paintable('path', 'd="M302 466 Q323 423 379 408 L748 304 L778 389 L424 493 Q348 501 302 466 Z" stroke-width="8"')}
                ${paintable('path', 'd="M730 314 L796 286 L850 307 L849 372 L788 398 L735 377 Z" stroke-width="8"')}
                ${paintable('path', 'd="M785 291 Q846 270 898 302 L894 362 Q840 388 786 385 Z" stroke-width="7"')}
                ${paintable('path', 'd="M213 625 A139 139 0 1 0 491 625 A139 139 0 1 0 213 625 Z M276 625 A76 76 0 1 0 428 625 A76 76 0 1 0 276 625 Z" fill-rule="evenodd" stroke-width="8"')}
                ${paintable('path', 'd="M348 486 V549 M348 701 V764 M209 625 H272 M424 625 H487" stroke-width="6"')}
                ${paintable('path', 'd="M192 648 L130 686 L166 722 L238 676 Z" stroke-width="6"')}
                ${paintable('path', 'd="M496 656 L560 695 L529 731 L459 683 Z" stroke-width="6"')}
                ${paintable('path', 'd="M783 218 Q820 180 857 218 Q894 181 929 218 L929 249 H783 Z" stroke-width="5"')}
                ${detail('path', 'd="M327 442 Q385 458 450 435 M474 420 L691 359 M535 486 L573 520 M268 593 L291 559 M404 594 L429 562 M304 713 L280 742 M399 714 L425 742" stroke-width="4"')}
            `)
        },
        mandacaru: {
            name: 'Mandacaru', icon: 'bi bi-flower1', label: 'Mandacaru — flores no chão seco',
            svg: scene(`
                ${paintable('path', 'd="M0 643 Q170 608 327 632 T654 620 T1000 642 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M379 690 V267 Q382 217 430 207 Q478 217 481 267 V690 Z" stroke-width="8"')}
                ${paintable('path', 'd="M381 500 H320 Q274 491 274 445 V350 Q276 310 313 307 Q350 310 353 350 V414 H381 Z" stroke-width="8"')}
                ${paintable('path', 'd="M480 416 H552 V311 Q555 270 594 270 Q633 273 635 312 V445 Q629 493 579 501 H480 Z" stroke-width="8"')}
                ${paintable('path', 'd="M395 260 Q402 199 431 165 Q461 199 468 260 Z" stroke-width="7"')}
                ${paintable('path', 'd="M543 283 Q551 224 582 190 Q613 224 621 283 Z" stroke-width="7"')}
                ${paintable('path', 'd="M268 350 Q276 304 302 278 Q329 304 337 350 Z" stroke-width="6"')}
                ${paintable('path', 'd="M397 172 Q431 122 466 172 L458 207 H405 Z" stroke-width="6"')}
                ${paintable('path', 'd="M548 203 Q581 151 614 203 L606 237 H556 Z" stroke-width="6"')}
                ${paintable('path', 'd="M84 704 L141 658 L216 671 L242 714 L168 742 L96 731 Z" stroke-width="5"')}
                ${paintable('path', 'd="M698 708 L762 660 L841 680 L862 723 L779 746 L713 733 Z" stroke-width="5"')}
                ${paintable('path', 'd="M266 652 L298 620 L331 650 L317 687 H277 Z" stroke-width="4"')}
                ${detail('path', 'd="M414 265 V649 M446 260 V651 M300 351 V452 M583 312 V461 M344 539 Q365 522 383 540 M484 543 Q509 525 535 543" stroke-width="3"')}
                ${detail('path', 'd="M124 686 l18 -21 M170 699 l21 -26 M742 693 l19 -22 M801 710 l20 -27" stroke-width="4"')}
            `)
        },
        serra: {
            name: 'Serra', icon: 'bi bi-triangle', label: 'Serra — caminho entre camadas',
            svg: scene(`
                ${paintable('path', 'd="M0 0 H1000 V397 L905 313 L806 383 L646 236 L516 354 L366 206 L228 364 L128 292 L0 409 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 501 L138 398 L260 464 L399 324 L540 453 L668 358 L805 476 L915 398 L1000 446 L1000 760 L0 760 Z" stroke-width="7"')}
                ${paintable('path', 'd="M0 628 L170 536 L332 600 L474 495 L643 589 L790 520 L1000 608 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 704 Q186 654 365 690 T705 681 T1000 698 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M454 760 Q491 700 513 625 Q537 532 590 452 Q592 531 625 620 Q648 701 715 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M351 694 Q386 652 424 645 Q459 656 477 696 L466 728 H361 Z" stroke-width="5"')}
                ${paintable('path', 'd="M735 668 Q771 620 811 614 Q849 628 865 669 L851 705 H748 Z" stroke-width="5"')}
                ${detail('path', 'd="M128 292 l31 39 l-45 -9 M366 206 l38 54 l-58 -18 M646 236 l41 54 l-58 -19 M905 313 l29 39 l-44 -16" stroke-width="5"')}
                ${detail('path', 'd="M76 573 Q127 539 180 568 M201 617 Q244 587 286 607 M814 561 Q862 534 913 560 M101 740 l-13 -38 M132 736 l6 -44 M901 734 l-12 -40 M935 734 l9 -37" stroke-width="4"')}
            `)
        },
        barco: {
            name: 'Barco', icon: 'bi bi-sailboat', label: 'Barco — partir também é respirar',
            svg: scene(`
                ${paintable('path', 'd="M0 0 H1000 V404 Q840 378 693 404 T374 395 T0 425 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 430 Q145 394 291 421 T568 412 T1000 402 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 582 Q169 540 337 570 T671 555 T1000 577 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M186 508 H814 L754 615 Q687 668 500 680 Q313 668 248 615 Z" stroke-width="9"')}
                ${paintable('path', 'd="M244 526 Q500 570 756 526 L721 595 Q639 632 500 640 Q361 632 279 595 Z" stroke-width="6"')}
                ${paintable('path', 'd="M488 508 V129 H516 V508 Z" stroke-width="7"')}
                ${paintable('path', 'd="M488 145 L278 438 H488 Z" stroke-width="7"')}
                ${paintable('path', 'd="M516 153 L744 440 H516 Z" stroke-width="7"')}
                ${paintable('path', 'd="M290 509 L137 655 L169 681 L344 535 Z" stroke-width="6"')}
                ${paintable('path', 'd="M710 511 L861 658 L828 684 L655 535 Z" stroke-width="6"')}
                ${paintable('path', 'd="M425 181 Q500 127 575 181 L553 217 H447 Z" stroke-width="5"')}
                ${paintable('path', 'd="M84 220 Q126 177 176 211 Q222 176 270 224 Q292 251 273 278 H89 Q69 249 84 220 Z" stroke-width="5"')}
                ${detail('path', 'd="M35 466 Q118 437 202 461 M763 466 Q858 438 955 460 M73 636 Q163 610 253 633 M751 642 Q855 613 956 636 M343 574 Q500 604 657 574" stroke-width="5"')}
                ${detail('path', 'd="M311 406 H460 M544 413 H696 M402 537 H595" stroke-width="4"')}
            `)
        },
        lua: {
            name: 'Lua & Eclipse', icon: 'bi bi-moon-stars', label: 'Lua & Eclipse — luz que permanece',
            svg: scene(`
                ${paintable('path', 'd="M0 0 H1000 V497 Q827 466 666 493 T332 481 T0 515 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 516 Q130 467 252 501 T516 486 T770 505 T1000 474 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 636 Q150 584 303 616 T620 601 T1000 621 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 705 Q170 664 335 692 T675 682 T1000 699 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="790" cy="206" r="118" stroke-width="7"')}
                ${paintable('circle', 'cx="838" cy="173" r="115" stroke-width="7"')}
                ${paintable('path', 'd="M206 625 Q220 555 274 486 Q310 548 305 625 Z" stroke-width="6"')}
                ${paintable('path', 'd="M239 558 Q190 529 151 462 Q210 482 274 526 Z" stroke-width="5"')}
                ${paintable('path', 'd="M290 537 Q342 501 388 430 Q392 505 333 575 Z" stroke-width="5"')}
                ${paintable('path', 'd="M62 191 L86 173 L110 191 L86 211 Z" stroke-width="4"')}
                ${paintable('path', 'd="M525 112 L551 94 L577 112 L551 132 Z" stroke-width="4"')}
                ${paintable('path', 'd="M416 260 L444 240 L472 260 L444 281 Z" stroke-width="4"')}
                ${paintable('path', 'd="M910 431 L936 412 L962 431 L936 452 Z" stroke-width="4"')}
                ${paintable('path', 'd="M557 382 Q606 344 654 382 Q703 344 751 382 L751 414 H557 Z" stroke-width="5"')}
                ${detail('path', 'd="M791 103 Q841 143 831 205 Q823 268 877 310 M143 682 Q174 655 208 679 M370 683 Q409 651 449 677 M766 650 Q805 620 846 646" stroke-width="4"')}
            `)
        }
    };

    const palettes = {
        ouro: {
            label: 'Ouro & Obsidiana', colors: [
                ['Dourado antigo', '#d4af37'], ['Âmbar', '#c47d30'], ['Bronze', '#8d6037'], ['Grafite', '#302d2a'], ['Marfim', '#f1e5c5']
            ]
        },
        sertao: {
            label: 'Sertão ao Entardecer', colors: [
                ['Terracota', '#b85f43'], ['Ocre', '#c58a32'], ['Cobre', '#a95735'], ['Verde-cacto', '#657342'], ['Areia', '#e2c18b']
            ]
        },
        noite: {
            label: 'Noite de Lua', colors: [
                ['Azul profundo', '#162d46'], ['Índigo', '#38437a'], ['Prata', '#c7ced1'], ['Névoa', '#a8b0af'], ['Azul-acinzentado', '#65768a']
            ]
        },
        terra: {
            label: 'Terra & Folhagem', colors: [
                ['Verde-oliva', '#68784b'], ['Musgo', '#3d5743'], ['Terra', '#79563f'], ['Creme', '#e8ddbd'], ['Ferrugem suave', '#a86249']
            ]
        }
    };

    const surfaces = {
        paper: { label: 'Papel creme', bg: '#eee4cf', region: '#fcf8ee', ink: '#252119' },
        white: { label: 'Branco clássico', bg: '#f7f7f4', region: '#fffefa', ink: '#1d1a16' },
        night: { label: 'Modo noturno', bg: '#171a1e', region: '#262b30', ink: '#e9dfc9' }
    };

    const state = {
        currentDrawing: 'arvore',
        currentClimate: 'ouro',
        currentColor: palettes.ouro.colors[0][1],
        currentColorName: palettes.ouro.colors[0][0],
        surface: 'paper',
        tool: 'brush',
        brushSize: 24,
        brushOpacity: 82,
        soundOn: false,
        breathingOn: false,
        canvasDirty: false
    };

    let history = [];
    let future = [];
    let painting = false;
    let movedThisStroke = false;
    let lastPoint = null;
    let lastSoundAt = 0;
    let breathingTimer = null;
    let audioContext = null;
    let audioMaster = null;
    let blankCanvasData = '';

    function renderDrawingSelector() {
        drawingSelector.innerHTML = Object.entries(drawings).map(([key, drawing]) => `
            <button class="select-img${key === state.currentDrawing ? ' active' : ''}" type="button" data-img="${key}" aria-label="${drawing.label}">
                <i class="${drawing.icon}"></i><span>${drawing.name}</span>
            </button>
        `).join('');

        drawingSelector.querySelectorAll('.select-img').forEach(button => {
            button.addEventListener('click', () => {
                const name = button.dataset.img;
                if (name === state.currentDrawing) return;
                if (hasArtwork() && !window.confirm('Trocar o desenho vai limpar o quadro atual. Quer continuar?')) return;
                loadDrawing(name);
            });
        });
    }

    function renderPalettes() {
        climateTabs.innerHTML = Object.entries(palettes).map(([key, paletteData]) => `
            <button class="climate-btn${key === state.currentClimate ? ' active' : ''}" type="button" role="tab" aria-selected="${key === state.currentClimate}" data-climate="${key}">${paletteData.label.replace(' & ', ' &<br>')}</button>
        `).join('');
        climateTabs.querySelectorAll('.climate-btn').forEach(button => {
            button.addEventListener('click', () => selectClimate(button.dataset.climate));
        });
        renderColors();
    }

    function renderColors() {
        const colors = palettes[state.currentClimate].colors;
        palette.innerHTML = colors.map(([name, color]) => `
            <button class="color-swatch${color.toLowerCase() === state.currentColor.toLowerCase() ? ' active' : ''}" type="button" style="background-color:${color}" data-color="${color}" data-color-name="${name}" title="${name}" aria-label="${name}"></button>
        `).join('');
        palette.querySelectorAll('.color-swatch').forEach(button => {
            button.addEventListener('click', () => selectColor(button.dataset.color, button.dataset.colorName));
        });
        selectedColorName.textContent = state.currentColorName;
    }

    function selectClimate(key) {
        state.currentClimate = key;
        const first = palettes[key].colors[0];
        state.currentColor = first[1];
        state.currentColorName = first[0];
        renderPalettes();
    }

    function selectColor(color, name) {
        state.currentColor = color;
        state.currentColorName = name;
        renderColors();
    }

    function applySurface(key, record = false) {
        state.surface = key;
        const theme = surfaces[key];
        stage.className = `drawing-stage surface-${key}`;
        stage.dataset.surface = key;
        stage.dataset.tool = state.tool;
        surfaceLabel.textContent = theme.label;
        svg.style.setProperty('--region-fill', theme.region);
        svg.style.setProperty('--ink', theme.ink);
        svg.querySelectorAll('.colorable').forEach(node => {
            if (!node.dataset.painted) node.style.fill = theme.region;
        });
        document.querySelectorAll('.surface-btn').forEach(button => {
            button.classList.toggle('active', button.dataset.surface === key);
        });
        if (record) pushHistory();
    }

    function setTool(tool) {
        state.tool = tool;
        stage.dataset.tool = tool;
        document.querySelectorAll('.tool-btn').forEach(button => button.classList.toggle('active', button.dataset.tool === tool));
    }

    function clearCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        state.canvasDirty = false;
    }

    function captureState() {
        return {
            drawing: state.currentDrawing,
            surface: state.surface,
            svg: svg.innerHTML,
            brush: canvas.toDataURL('image/png')
        };
    }

    function stateIsEqual(a, b) {
        return Boolean(a && b && a.drawing === b.drawing && a.surface === b.surface && a.svg === b.svg && a.brush === b.brush);
    }

    function pushHistory() {
        const snapshot = captureState();
        if (stateIsEqual(history[history.length - 1], snapshot)) {
            updateHistoryUI();
            return;
        }
        history.push(snapshot);
        future = [];
        updateHistoryUI();
    }

    function restoreState(snapshot) {
        state.currentDrawing = snapshot.drawing;
        state.surface = snapshot.surface;
        svg.innerHTML = snapshot.svg;
        clearCanvas();
        const image = new Image();
        image.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
            state.canvasDirty = snapshot.brush !== blankCanvasData;
            applySurface(snapshot.surface);
            updateLabels();
            updateStatus();
        };
        image.src = snapshot.brush;
        renderDrawingSelector();
        applySurface(snapshot.surface);
        updateLabels();
        updateStatus();
    }

    function undo() {
        if (history.length <= 1) return;
        const current = history.pop();
        future.push(current);
        restoreState(history[history.length - 1]);
        updateHistoryUI();
    }

    function redo() {
        if (!future.length) return;
        const next = future.pop();
        history.push(next);
        restoreState(next);
        updateHistoryUI();
    }

    function updateHistoryUI() {
        const undoBtn = document.getElementById('undoBtn');
        const redoBtn = document.getElementById('redoBtn');
        undoBtn.disabled = history.length <= 1;
        redoBtn.disabled = future.length === 0;
        historyLabel.textContent = `${history.length} ${history.length === 1 ? 'momento guardado' : 'momentos guardados'}`;
    }

    function updateLabels() {
        activeDrawingLabel.textContent = drawings[state.currentDrawing].name;
        document.querySelectorAll('.select-img').forEach(button => button.classList.toggle('active', button.dataset.img === state.currentDrawing));
    }

    function updateStatus(message) {
        if (message) {
            workStatus.textContent = message;
            window.clearTimeout(updateStatus.timer);
            updateStatus.timer = window.setTimeout(() => updateStatus(), 2300);
            return;
        }
        workStatus.textContent = hasArtwork() ? 'Pinceladas em curso' : 'Quadro em branco';
    }

    function loadDrawing(name) {
        state.currentDrawing = name;
        svg.innerHTML = drawings[name].svg;
        svg.setAttribute('aria-label', drawings[name].label);
        clearCanvas();
        applySurface(state.surface);
        renderDrawingSelector();
        updateLabels();
        history = [captureState()];
        future = [];
        updateHistoryUI();
        updateStatus('Novo horizonte escolhido');
    }

    function hasArtwork() {
        return Boolean(svg.querySelector('.colorable[data-painted]')) || state.canvasDirty;
    }

    function getPoint(event) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: ((event.clientX - rect.left) / rect.width) * canvas.width,
            y: ((event.clientY - rect.top) / rect.height) * canvas.height
        };
    }

    function targetAt(event) {
        canvas.style.pointerEvents = 'none';
        let target;
        try { target = document.elementFromPoint(event.clientX, event.clientY); } finally { canvas.style.pointerEvents = 'auto'; }
        return target?.closest('#coloringSVG .colorable');
    }

    function fillAt(event) {
        const target = targetAt(event);
        if (!target || target.classList.contains('scene-surface')) return;
        target.style.fill = state.currentColor;
        target.dataset.painted = 'true';
        pushHistory();
        playTexture(.7, 'fill');
        updateStatus(`${state.currentColorName} aplicado`);
    }

    function configureBrush() {
        ctx.lineWidth = state.brushSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.globalAlpha = state.brushOpacity / 100;
        ctx.globalCompositeOperation = state.tool === 'eraser' ? 'destination-out' : 'source-over';
        ctx.strokeStyle = state.currentColor;
    }

    function drawDot(point) {
        configureBrush();
        ctx.beginPath();
        ctx.arc(point.x, point.y, Math.max(1, state.brushSize / 2), 0, Math.PI * 2);
        ctx.fillStyle = state.currentColor;
        ctx.fill();
    }

    function beginStroke(event) {
        if (!event.isPrimary) return;
        event.preventDefault();
        if (state.tool === 'fill') {
            fillAt(event);
            return;
        }
        painting = true;
        movedThisStroke = false;
        lastPoint = getPoint(event);
        configureBrush();
        drawDot(lastPoint);
        canvas.setPointerCapture?.(event.pointerId);
        state.canvasDirty = true;
        playTexture(.35, state.tool);
    }

    function drawStroke(event) {
        if (!painting || !event.isPrimary) return;
        event.preventDefault();
        const point = getPoint(event);
        const distance = Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y);
        if (distance < .5) return;
        configureBrush();
        ctx.beginPath();
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
        lastPoint = point;
        movedThisStroke = true;
        playTexture(Math.min(1, distance / 20), state.tool);
    }

    function endStroke(event) {
        if (!painting) return;
        event?.preventDefault();
        painting = false;
        lastPoint = null;
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
        if (movedThisStroke || state.tool === 'brush' || state.tool === 'eraser') {
            pushHistory();
            updateStatus(state.tool === 'eraser' ? 'Marca suavizada' : 'Pincelada guardada');
        }
        movedThisStroke = false;
    }

    function updateBrushReadouts() {
        document.getElementById('brushSizeValue').textContent = `${state.brushSize} px`;
        document.getElementById('brushOpacityValue').textContent = `${state.brushOpacity}%`;
    }

    function setupAudio() {
        if (audioContext) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        audioContext = new AudioCtx();
        audioMaster = audioContext.createGain();
        audioMaster.gain.value = .16;
        audioMaster.connect(audioContext.destination);
    }

    function playTexture(intensity = .5, kind = 'brush') {
        if (!state.soundOn || !audioContext || !audioMaster) return;
        const now = performance.now();
        if (now - lastSoundAt < 55) return;
        lastSoundAt = now;
        const duration = kind === 'fill' ? .18 : .055;
        const length = Math.floor(audioContext.sampleRate * duration);
        const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i += 1) {
            const fade = Math.sin(Math.PI * i / length);
            data[i] = (Math.random() * 2 - 1) * fade;
        }
        const source = audioContext.createBufferSource();
        const filter = audioContext.createBiquadFilter();
        const gain = audioContext.createGain();
        filter.type = 'lowpass';
        filter.frequency.value = kind === 'eraser' ? 950 : 1500 + intensity * 1200;
        gain.gain.setValueAtTime(.0001, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(.04 + intensity * .035, audioContext.currentTime + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, audioContext.currentTime + duration);
        source.buffer = buffer;
        source.connect(filter);
        filter.connect(gain);
        gain.connect(audioMaster);
        source.start();
        source.stop(audioContext.currentTime + duration + .01);
    }

    function updateSoundButton() {
        const button = document.getElementById('soundToggle');
        button.setAttribute('aria-pressed', String(state.soundOn));
        button.innerHTML = state.soundOn
            ? '<i class="bi bi-volume-up"></i><span>Som: ligado</span>'
            : '<i class="bi bi-volume-mute"></i><span>Som: mudo</span>';
    }

    function updateBreathingButton() {
        const button = document.getElementById('breathingToggle');
        const orb = document.getElementById('breathingOrb');
        button.setAttribute('aria-pressed', String(state.breathingOn));
        button.innerHTML = state.breathingOn
            ? '<i class="bi bi-wind"></i><span>Respiração: ativa</span>'
            : '<i class="bi bi-wind"></i><span>Respiração calma</span>';
        orb.classList.toggle('active', state.breathingOn);
        if (!state.breathingOn) {
            window.clearInterval(breathingTimer);
            document.getElementById('breathingText').textContent = 'pausa';
        }
    }

    function toggleBreathing() {
        state.breathingOn = !state.breathingOn;
        updateBreathingButton();
        if (!state.breathingOn) return;
        const phases = ['inspire', 'segure', 'solte', 'pausa'];
        let index = 0;
        document.getElementById('breathingText').textContent = phases[index];
        breathingTimer = window.setInterval(() => {
            index = (index + 1) % phases.length;
            document.getElementById('breathingText').textContent = phases[index];
        }, 2000);
    }

    function cloneSvgForExport() {
        const clone = svg.cloneNode(true);
        const theme = surfaces[state.surface];
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
        clone.setAttribute('width', '1000');
        clone.setAttribute('height', '760');
        clone.style.background = 'transparent';
        clone.querySelectorAll('.colorable').forEach(node => {
            node.style.fill = node.dataset.painted ? node.style.fill : theme.region;
            node.style.stroke = theme.ink;
        });
        clone.querySelectorAll('.detail-line').forEach(node => { node.style.stroke = theme.ink; });
        clone.querySelectorAll('.detail-light').forEach(node => { node.style.stroke = '#ffffff'; });
        return clone;
    }

    function downloadArtwork(title, ratio) {
        const exportWidth = 1080;
        const exportHeight = ratio === 'portrait' ? 1350 : 1080;
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = exportWidth;
        exportCanvas.height = exportHeight;
        const exportCtx = exportCanvas.getContext('2d');
        const theme = surfaces[state.surface];
        const meta = drawings[state.currentDrawing];
        const margin = 70;
        const boardWidth = exportWidth - margin * 2;
        const boardHeight = boardWidth * .76;
        const boardTop = ratio === 'portrait' ? 208 : 132;

        exportCtx.fillStyle = theme.bg;
        exportCtx.fillRect(0, 0, exportWidth, exportHeight);
        exportCtx.fillStyle = theme.ink;
        exportCtx.globalAlpha = .5;
        exportCtx.font = '600 18px Montserrat, sans-serif';
        exportCtx.letterSpacing = '4px';
        exportCtx.fillText('FT.GRAFIIA / ACALME-SE', margin, 76);
        exportCtx.globalAlpha = 1;
        exportCtx.font = '600 34px Playfair Display, serif';
        exportCtx.fillText(meta.name, margin, 124);

        const svgBlob = new Blob([new XMLSerializer().serializeToString(cloneSvgForExport())], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);
        const image = new Image();
        image.onload = () => {
            exportCtx.drawImage(image, margin, boardTop, boardWidth, boardHeight);
            exportCtx.drawImage(canvas, margin, boardTop, boardWidth, boardHeight);
            URL.revokeObjectURL(svgUrl);
            exportCtx.fillStyle = theme.ink;
            exportCtx.globalAlpha = .76;
            exportCtx.font = 'italic 22px Playfair Display, serif';
            if (title) exportCtx.fillText(title, margin, boardTop + boardHeight + 58);
            exportCtx.globalAlpha = .48;
            exportCtx.font = '500 12px Poppins, sans-serif';
            exportCtx.letterSpacing = '2px';
            exportCtx.fillText('ft.grafiia  ·  uma pausa em forma de cor', margin, exportHeight - 42);
            exportCtx.globalAlpha = 1;
            exportCanvas.toBlob(blob => {
                const link = document.createElement('a');
                const safeTitle = (title || meta.name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
                link.download = `ft-grafiia-${safeTitle || 'obra'}-${ratio}.png`;
                link.href = URL.createObjectURL(blob);
                link.click();
                window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
                updateStatus('PNG guardado no seu dispositivo');
            }, 'image/png');
        };
        image.onerror = () => {
            URL.revokeObjectURL(svgUrl);
            updateStatus('Não foi possível preparar a imagem');
        };
        image.src = svgUrl;
    }

    function setupEvents() {
        canvas.addEventListener('pointerdown', beginStroke, { passive: false });
        canvas.addEventListener('pointermove', drawStroke, { passive: false });
        canvas.addEventListener('pointerup', endStroke, { passive: false });
        canvas.addEventListener('pointercancel', endStroke, { passive: false });
        canvas.addEventListener('pointerleave', event => { if (painting && event.buttons === 0) endStroke(event); }, { passive: false });

        document.querySelectorAll('.tool-btn').forEach(button => button.addEventListener('click', () => setTool(button.dataset.tool)));
        document.querySelectorAll('.surface-btn').forEach(button => button.addEventListener('click', () => {
            if (button.dataset.surface !== state.surface) applySurface(button.dataset.surface, true);
        }));

        document.getElementById('brushSize').addEventListener('input', event => {
            state.brushSize = Number(event.target.value);
            updateBrushReadouts();
        });
        document.getElementById('brushOpacity').addEventListener('input', event => {
            state.brushOpacity = Number(event.target.value);
            updateBrushReadouts();
        });
        document.getElementById('undoBtn').addEventListener('click', undo);
        document.getElementById('redoBtn').addEventListener('click', redo);
        document.getElementById('resetBtn').addEventListener('click', () => {
            if (!hasArtwork() || window.confirm('Reiniciar vai apagar as cores e pinceladas deste quadro. Continuar?')) loadDrawing(state.currentDrawing);
        });
        document.getElementById('soundToggle').addEventListener('click', () => {
            state.soundOn = !state.soundOn;
            if (state.soundOn) {
                setupAudio();
                audioContext?.resume();
                playTexture(.4, 'fill');
            }
            updateSoundButton();
        });
        document.getElementById('breathingToggle').addEventListener('click', toggleBreathing);
        document.getElementById('saveBtn').addEventListener('click', () => {
            document.getElementById('artTitleInput').value = '';
            if (typeof exportDialog.showModal === 'function') exportDialog.showModal();
            else exportDialog.setAttribute('open', '');
            window.setTimeout(() => document.getElementById('artTitleInput').focus(), 50);
        });
        document.getElementById('closeExport').addEventListener('click', () => exportDialog.close());
        exportForm.addEventListener('submit', event => {
            event.preventDefault();
            const title = document.getElementById('artTitleInput').value.trim();
            const ratio = exportForm.querySelector('input[name="exportRatio"]:checked').value;
            exportDialog.close();
            downloadArtwork(title, ratio);
        });
        exportDialog.addEventListener('click', event => { if (event.target === exportDialog) exportDialog.close(); });

        document.addEventListener('keydown', event => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
                event.preventDefault();
                if (event.shiftKey) redo(); else undo();
            }
            if (event.key === 'Escape' && exportDialog.open) exportDialog.close();
        });
    }

    function initialise() {
        blankCanvasData = canvas.toDataURL('image/png');
        renderPalettes();
        setupEvents();
        updateBrushReadouts();
        updateSoundButton();
        updateBreathingButton();
        loadDrawing('arvore');
    }

    initialise();
})();
