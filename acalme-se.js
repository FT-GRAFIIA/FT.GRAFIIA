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
                ${paintable('path', 'd="M0 490 Q150 426 300 463 T600 448 T1000 470 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 558 Q210 505 410 548 T1000 530 L1000 760 L0 760 Z" stroke-width="4"')}
                ${paintable('path', 'd="M415 760 C425 654 417 523 447 397 C456 360 477 345 496 363 C513 379 510 424 508 467 C503 565 535 654 552 760 Z" stroke-width="7"')}
                ${paintable('path', 'd="M455 464 C409 419 359 372 286 328 L307 298 C374 335 433 367 478 407 Z" stroke-width="7"')}
                ${paintable('path', 'd="M491 418 C556 366 620 326 709 291 L730 328 C637 363 574 408 516 455 Z" stroke-width="7"')}
                ${paintable('path', 'd="M462 390 C431 324 416 267 423 196 C427 151 455 122 488 124 C520 126 535 158 528 203 C517 273 507 326 490 391 Z" stroke-width="6"')}
                ${paintable('path', 'd="M435 315 C371 295 311 265 268 222 C243 198 242 165 266 146 C291 126 323 137 347 165 C384 207 414 252 454 302 Z" stroke-width="6"')}
                ${paintable('path', 'd="M521 316 C589 290 653 258 701 213 C725 190 726 159 704 139 C680 117 648 130 620 158 C582 197 548 248 505 303 Z" stroke-width="6"')}
                ${paintable('path', 'd="M410 286 C364 252 339 214 345 179 C351 144 380 124 411 137 C441 149 453 183 449 222 Z" stroke-width="5"')}
                ${paintable('path', 'd="M548 285 C594 249 622 210 617 175 C612 140 583 120 552 134 C522 148 509 182 513 222 Z" stroke-width="5"')}
                ${paintable('path', 'd="M455 722 C423 697 381 675 335 670 L353 646 C397 651 439 666 478 693 Z" stroke-width="5"')}
                ${paintable('path', 'd="M513 710 C565 677 612 663 667 660 L676 688 C618 693 575 707 526 739 Z" stroke-width="5"')}
                ${detail('path', 'd="M466 438 Q483 468 472 520 T483 622 M494 435 Q478 489 495 548 T500 676 M457 222 Q486 241 516 217 M313 189 Q342 203 374 191 M631 191 Q665 204 692 184" stroke-width="5"')}
                ${detail('path', 'd="M58 579 Q106 560 150 573 M792 568 Q840 549 902 563 M182 620 l28 -7 M732 629 l35 4" stroke-width="4"')}
            `)
        },
        lago: {
            name: 'Lago', icon: 'bi bi-water', label: 'Lago — espelho do céu',
            svg: scene(`
                ${paintable('path', 'd="M0 312 Q104 252 208 285 T395 276 Q488 228 578 277 T767 263 Q883 236 1000 290 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 386 Q138 344 283 370 T548 348 T790 360 T1000 340 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 394 Q250 377 500 397 T1000 390 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 502 Q165 470 332 491 T643 478 T1000 500 L1000 760 L0 760 Z" stroke-width="4"')}
                ${paintable('path', 'd="M0 628 Q177 588 366 618 T715 603 T1000 628 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M62 338 C70 285 87 245 108 218 C126 252 133 295 130 344 Z" stroke-width="5"')}
                ${paintable('path', 'd="M97 356 C116 301 144 270 171 244 C175 296 163 337 127 373 Z" stroke-width="5"')}
                ${paintable('path', 'd="M883 370 C891 312 911 272 935 236 C954 284 954 330 929 376 Z" stroke-width="5"')}
                ${paintable('path', 'd="M928 368 C954 317 975 294 1000 276 L1000 385 Z" stroke-width="5"')}
                ${paintable('path', 'd="M62 657 Q202 631 333 655 L309 690 Q183 666 46 697 Z" stroke-width="4"')}
                ${paintable('path', 'd="M711 656 Q846 623 994 655 L1000 708 Q842 680 724 702 Z" stroke-width="4"')}
                ${paintable('path', 'd="M676 121 Q730 77 795 123 Q850 88 902 136 Q934 162 915 196 L666 196 Q647 158 676 121 Z" stroke-width="5"')}
                ${paintable('path', 'd="M130 150 Q184 110 236 148 Q278 119 324 161 Q348 185 331 210 L122 210 Q106 179 130 150 Z" stroke-width="5"')}
                ${detail('path', 'd="M168 430 Q260 414 348 431 M430 463 Q530 445 629 462 M706 424 Q800 411 893 425 M239 538 Q332 524 413 539 M560 574 Q657 557 744 570 M88 401 Q160 389 226 399" stroke-width="5"')}
                ${detail('path', 'd="M102 366 l-18 32 m53 -32 l19 36 M930 373 l-19 37 m47 -40 l19 33" stroke-width="3"')}
            `)
        },
        ceu: {
            name: 'Céu', icon: 'bi bi-cloud-sun', label: 'Céu — o espaço entre as coisas',
            svg: scene(`
                ${paintable('path', 'd="M0 520 Q120 460 250 493 T500 477 T760 496 T1000 464 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 611 Q150 560 302 589 T600 576 T1000 597 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M84 223 C72 170 121 136 175 155 C191 91 283 81 317 139 C367 116 424 149 420 201 C418 228 396 246 365 251 L121 251 C101 247 88 239 84 223 Z" stroke-width="6"')}
                ${paintable('path', 'd="M574 332 C560 287 597 251 643 258 C658 204 728 194 762 239 C812 214 879 250 876 302 C874 333 849 352 814 357 L612 357 C592 354 579 347 574 332 Z" stroke-width="6"')}
                ${paintable('path', 'd="M710 112 C710 75 739 46 775 46 C812 46 842 75 842 112 C842 156 803 188 775 209 C748 188 710 156 710 112 Z" stroke-width="6"')}
                ${paintable('path', 'd="M778 46 L778 15 M729 71 L707 48 M829 71 L851 48 M713 116 L681 116 M841 116 L873 116 M735 167 L711 192 M820 167 L844 192" stroke-width="7"')}
                ${paintable('path', 'd="M0 652 Q192 616 378 643 T710 627 T1000 647 L1000 760 L0 760 Z" stroke-width="5"')}
                ${detail('path', 'd="M119 198 Q157 183 191 198 M222 184 Q260 169 292 184 M632 302 Q670 285 704 302 M742 288 Q778 273 812 289 M157 554 Q249 532 330 548 M776 531 Q858 516 936 535" stroke-width="4"')}
                ${detail('path', 'd="M500 93 Q521 75 542 93 Q563 75 584 93 M370 344 Q395 323 420 344" stroke-width="4"')}
            `)
        },
        igreja: {
            name: 'Igreja', icon: 'bi bi-building', label: 'Igreja — pedra, sino e memória',
            svg: scene(`
                ${paintable('path', 'd="M0 623 Q213 585 410 613 T1000 606 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M218 610 L246 322 L339 322 L354 610 Z" stroke-width="7"')}
                ${paintable('path', 'd="M661 610 L675 322 L768 322 L796 610 Z" stroke-width="7"')}
                ${paintable('path', 'd="M228 323 L293 218 L357 323 Z" stroke-width="7"')}
                ${paintable('path', 'd="M660 323 L722 218 L784 323 Z" stroke-width="7"')}
                ${paintable('path', 'd="M301 610 L301 351 L699 351 L699 610 Z" stroke-width="8"')}
                ${paintable('path', 'd="M284 351 L716 351 L680 303 L320 303 Z" stroke-width="7"')}
                ${paintable('path', 'd="M385 610 L385 515 Q500 408 615 515 L615 610 Z" stroke-width="7"')}
                ${paintable('path', 'd="M443 610 L443 507 Q500 458 557 507 L557 610 Z" stroke-width="6"')}
                ${paintable('path', 'd="M270 425 L312 388 L352 425 L337 489 L287 489 Z" stroke-width="6"')}
                ${paintable('path', 'd="M648 425 L688 388 L730 425 L714 489 L664 489 Z" stroke-width="6"')}
                ${paintable('path', 'd="M464 277 Q500 240 536 277 L525 315 L475 315 Z" stroke-width="6"')}
                ${paintable('path', 'd="M486 218 L486 177 L514 177 L514 218 Z" stroke-width="5"')}
                ${paintable('path', 'd="M466 178 L500 126 L534 178 Z" stroke-width="6"')}
                ${paintable('path', 'd="M500 128 L500 83 M477 103 L523 103" stroke-width="6"')}
                ${paintable('path', 'd="M326 617 L674 617 L704 657 L296 657 Z" stroke-width="5"')}
                ${paintable('path', 'd="M278 670 L722 670 L749 706 L251 706 Z" stroke-width="5"')}
                ${detail('path', 'd="M294 334 L290 564 M725 334 L732 564 M412 366 L412 456 M588 366 L588 456 M480 277 L520 277" stroke-width="4"')}
                ${detail('path', 'd="M116 643 l25 -21 l25 21 M842 635 l26 -24 l25 24" stroke-width="5"')}
            `)
        },
        aves: {
            name: 'Aves', icon: 'bi bi-feather', label: 'Aves — quando o horizonte chama',
            svg: scene(`
                ${paintable('path', 'd="M0 476 Q126 421 256 449 T514 438 T760 455 T1000 424 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 576 Q183 534 360 566 T700 549 T1000 574 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M119 142 C112 104 137 75 169 78 C201 81 216 113 207 146 C198 180 171 207 153 222 C142 204 123 178 119 142 Z" stroke-width="5"')}
                ${paintable('path', 'd="M122 145 C77 126 46 101 28 72 C68 73 105 85 139 109 Z" stroke-width="5"')}
                ${paintable('path', 'd="M205 144 C249 121 281 96 300 65 C261 68 223 80 189 109 Z" stroke-width="5"')}
                ${paintable('path', 'd="M415 234 C409 205 429 182 454 185 C480 188 494 214 487 240 C480 269 459 291 445 303 C435 289 419 263 415 234 Z" stroke-width="5"')}
                ${paintable('path', 'd="M418 237 C380 221 355 201 340 176 C372 177 401 187 432 207 Z" stroke-width="5"')}
                ${paintable('path', 'd="M485 237 C520 219 544 198 558 173 C528 176 501 185 475 206 Z" stroke-width="5"')}
                ${paintable('path', 'd="M709 122 C704 99 720 81 740 83 C761 86 772 106 767 128 C761 151 746 168 734 179 C725 167 712 143 709 122 Z" stroke-width="4"')}
                ${paintable('path', 'd="M711 126 C682 114 662 99 651 80 C675 82 696 90 720 106 Z" stroke-width="4"')}
                ${paintable('path', 'd="M765 126 C791 113 809 97 820 77 C798 80 778 87 758 104 Z" stroke-width="4"')}
                ${paintable('path', 'd="M0 622 Q175 586 345 617 T681 604 T1000 624 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M820 441 C842 400 854 362 857 319 C888 349 899 393 890 446 Z" stroke-width="5"')}
                ${paintable('path', 'd="M862 429 C885 389 909 360 938 344 C941 384 919 425 882 452 Z" stroke-width="5"')}
                ${detail('path', 'd="M62 530 Q126 500 188 522 M231 500 Q291 477 347 500 M702 506 Q774 482 839 503 M119 638 l-22 43 M151 631 l-6 50 M906 630 l-20 49 M941 633 l8 43" stroke-width="4"')}
            `)
        },
        canhao: {
            name: 'Canhão', icon: 'bi bi-shield', label: 'Canhão — ferro que guarda histórias',
            svg: scene(`
                ${paintable('path', 'd="M0 577 Q170 531 349 559 T684 548 T1000 577 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M160 623 L276 534 L500 534 L606 623 L572 666 L190 666 Z" stroke-width="7"')}
                ${paintable('path', 'd="M244 515 L302 456 L519 456 L580 515 L552 549 L268 549 Z" stroke-width="7"')}
                ${paintable('path', 'd="M309 455 C324 415 360 394 410 390 L763 302 L790 384 L441 485 C388 496 339 485 309 455 Z" stroke-width="8"')}
                ${paintable('path', 'd="M728 310 L798 286 L852 309 L850 366 L783 392 L733 371 Z" stroke-width="8"')}
                ${paintable('path', 'd="M782 294 Q848 273 894 305 L889 357 Q841 381 785 383 Z" stroke-width="7"')}
                ${paintable('path', 'd="M214 611 C214 535 274 475 350 475 C426 475 486 535 486 611 C486 687 426 744 350 744 C274 744 214 687 214 611 Z" stroke-width="8"')}
                ${paintable('path', 'd="M278 611 C278 571 310 539 350 539 C390 539 422 571 422 611 C422 651 390 683 350 683 C310 683 278 651 278 611 Z" stroke-width="6"')}
                ${paintable('path', 'd="M350 475 L350 539 M350 683 L350 744 M214 611 L278 611 M422 611 L486 611" stroke-width="6"')}
                ${paintable('path', 'd="M196 635 L139 676 L173 707 L238 661 Z" stroke-width="6"')}
                ${paintable('path', 'd="M491 641 L553 683 L526 718 L460 668 Z" stroke-width="6"')}
                ${paintable('path', 'd="M81 692 L156 680 L220 707 L202 735 L106 730 Z" stroke-width="5"')}
                ${paintable('path', 'd="M789 213 Q820 180 851 213 Q882 180 913 213 L913 242 L789 242 Z" stroke-width="5"')}
                ${detail('path', 'd="M331 433 Q392 448 452 427 M476 412 L690 353 M548 475 L577 509 M267 581 L290 552 M403 582 L425 557 M305 691 L283 718 M396 691 L419 718" stroke-width="4"')}
            `)
        },
        mandacaru: {
            name: 'Mandacaru', icon: 'bi bi-flower1', label: 'Mandacaru — flores no chão seco',
            svg: scene(`
                ${paintable('path', 'd="M0 635 Q162 600 314 622 T612 611 T1000 632 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M386 670 L386 258 Q390 214 429 205 Q469 205 478 253 L478 670 Z" stroke-width="8"')}
                ${paintable('path', 'd="M387 492 L322 492 Q278 486 275 444 L275 342 Q280 306 314 305 Q349 305 354 343 L354 403 L387 403 Z" stroke-width="8"')}
                ${paintable('path', 'd="M477 401 L550 401 L550 301 Q555 267 590 267 Q625 267 630 304 L630 441 Q622 490 581 499 L477 499 Z" stroke-width="8"')}
                ${paintable('path', 'd="M398 244 Q405 184 431 158 Q458 180 466 244 Z" stroke-width="7"')}
                ${paintable('path', 'd="M540 274 Q550 218 579 190 Q608 216 616 274 Z" stroke-width="7"')}
                ${paintable('path', 'd="M267 343 Q276 303 300 279 Q326 304 331 343 Z" stroke-width="6"')}
                ${paintable('path', 'd="M396 170 Q431 120 466 170 L457 202 L405 202 Z" stroke-width="6"')}
                ${paintable('path', 'd="M548 200 Q580 149 614 200 L606 231 L555 231 Z" stroke-width="6"')}
                ${paintable('path', 'd="M84 694 l54 -39 l71 9 l27 39 l-74 25 l-70 -12 Z" stroke-width="5"')}
                ${paintable('path', 'd="M700 700 l62 -44 l74 17 l21 43 l-79 23 l-68 -15 Z" stroke-width="5"')}
                ${paintable('path', 'd="M269 635 l28 -24 l29 26 l-12 29 l-38 0 Z" stroke-width="4"')}
                ${detail('path', 'd="M416 250 L416 633 M445 246 L445 639 M300 338 L300 449 M580 300 L580 453 M348 536 Q375 522 387 540 M480 541 Q507 525 531 542" stroke-width="3"')}
                ${detail('path', 'd="M126 677 l17 -19 M168 690 l20 -23 M745 685 l18 -18 M800 702 l19 -24" stroke-width="4"')}
            `)
        },
        serra: {
            name: 'Serra', icon: 'bi bi-triangle', label: 'Serra — caminho entre camadas',
            svg: scene(`
                ${paintable('path', 'd="M0 400 L126 284 L227 355 L363 191 L515 349 L646 224 L808 371 L905 294 L1000 370 L1000 760 L0 760 Z" stroke-width="7"')}
                ${paintable('path', 'd="M0 505 L137 403 L259 462 L400 325 L538 449 L666 358 L803 472 L913 397 L1000 442 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 622 L170 533 L331 594 L474 491 L641 584 L788 515 L1000 603 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 700 Q187 650 362 684 T702 678 T1000 693 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M463 760 C492 705 507 645 522 588 C539 528 561 489 594 447 C596 500 611 546 628 594 C649 655 679 707 716 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M357 690 Q385 652 420 642 Q453 654 470 690 L462 720 L365 720 Z" stroke-width="5"')}
                ${paintable('path', 'd="M738 662 Q773 616 808 611 Q843 625 859 665 L846 700 L751 699 Z" stroke-width="5"')}
                ${detail('path', 'd="M126 284 l31 39 l-45 -9 M363 191 l37 53 l-56 -18 M646 224 l40 53 l-56 -19 M905 294 l27 38 l-42 -16" stroke-width="5"')}
                ${detail('path', 'd="M80 570 Q126 538 176 564 M202 614 Q242 585 283 603 M815 557 Q859 534 908 557 M100 738 l-12 -35 M130 734 l5 -42 M902 731 l-12 -38 M933 730 l8 -35" stroke-width="4"')}
            `)
        },
        barco: {
            name: 'Barco', icon: 'bi bi-sailboat', label: 'Barco — partir também é respirar',
            svg: scene(`
                ${paintable('path', 'd="M0 417 Q139 379 283 406 T545 395 T780 410 T1000 389 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 574 Q168 534 337 562 T667 548 T1000 573 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M198 500 L803 500 L743 611 Q691 662 503 672 Q314 662 258 611 Z" stroke-width="9"')}
                ${paintable('path', 'd="M254 518 Q499 563 748 518 L716 591 Q638 625 504 632 Q365 625 287 591 Z" stroke-width="6"')}
                ${paintable('path', 'd="M491 500 L491 126 L515 126 L515 500 Z" stroke-width="7"')}
                ${paintable('path', 'd="M491 143 L284 431 L491 431 Z" stroke-width="7"')}
                ${paintable('path', 'd="M515 153 L741 436 L515 436 Z" stroke-width="7"')}
                ${paintable('path', 'd="M289 502 L141 657 L169 678 L340 530 Z" stroke-width="6"')}
                ${paintable('path', 'd="M717 504 L856 658 L829 681 L669 530 Z" stroke-width="6"')}
                ${paintable('path', 'd="M426 178 Q500 125 574 178 L553 213 L447 213 Z" stroke-width="5"')}
                ${paintable('path', 'd="M88 218 Q129 178 177 211 Q222 176 266 222 Q290 246 272 273 L92 273 Q72 247 88 218 Z" stroke-width="5"')}
                ${detail('path', 'd="M37 457 Q117 431 199 452 M765 458 Q858 431 953 455 M77 626 Q162 605 246 625 M756 632 Q852 609 952 628 M350 565 Q500 594 654 565" stroke-width="5"')}
                ${detail('path', 'd="M315 400 L464 400 M541 407 L692 407 M405 528 L590 528" stroke-width="4"')}
            `)
        },
        lua: {
            name: 'Lua & Eclipse', icon: 'bi bi-moon-stars', label: 'Lua & Eclipse — luz que permanece',
            svg: scene(`
                ${paintable('path', 'd="M0 510 Q116 458 244 489 T507 472 T762 491 T1000 455 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 623 Q146 568 298 603 T615 587 T1000 610 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 693 Q170 652 334 681 T671 672 T1000 687 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M699 218 C699 111 772 42 864 57 C808 90 780 144 788 205 C796 274 844 324 906 340 C824 387 717 331 699 218 Z" stroke-width="8"')}
                ${paintable('path', 'd="M207 618 C222 553 252 494 302 451 C320 503 323 555 307 621 Z" stroke-width="6"')}
                ${paintable('path', 'd="M236 554 C191 529 160 494 145 449 C198 466 238 492 269 525 Z" stroke-width="5"')}
                ${paintable('path', 'd="M291 531 C338 499 371 460 388 414 C396 469 380 523 333 565 Z" stroke-width="5"')}
                ${paintable('path', 'd="M65 193 L85 177 L105 193 L85 209 Z" stroke-width="4"')}
                ${paintable('path', 'd="M530 114 L550 98 L570 114 L550 130 Z" stroke-width="4"')}
                ${paintable('path', 'd="M425 258 L445 242 L465 258 L445 274 Z" stroke-width="4"')}
                ${paintable('path', 'd="M913 434 L933 418 L953 434 L933 450 Z" stroke-width="4"')}
                ${paintable('path', 'd="M568 376 Q608 344 648 376 Q688 344 728 376 L728 406 L568 406 Z" stroke-width="5"')}
                ${detail('path', 'd="M767 104 Q815 144 808 204 Q802 264 850 309 M144 672 Q174 650 203 670 M374 673 Q411 648 445 669 M768 640 Q803 618 838 638" stroke-width="4"')}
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
