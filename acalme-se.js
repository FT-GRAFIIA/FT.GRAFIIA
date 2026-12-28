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
                ${paintable('circle', 'cx="858" cy="112" r="52" stroke-width="6"')}
                ${paintable('path', 'd="M919 104 L950 112 L919 120 Z" stroke-width="4"')}
                ${paintable('path', 'd="M907 150 L923 177 L896 161 Z" stroke-width="4"')}
                ${paintable('path', 'd="M866 173 L858 204 L850 173 Z" stroke-width="4"')}
                ${paintable('path', 'd="M820 161 L793 177 L809 150 Z" stroke-width="4"')}
                ${paintable('path', 'd="M797 120 L766 112 L797 104 Z" stroke-width="4"')}
                ${paintable('path', 'd="M809 74 L793 47 L820 63 Z" stroke-width="4"')}
                ${paintable('path', 'd="M850 51 L858 20 L866 51 Z" stroke-width="4"')}
                ${paintable('path', 'd="M896 63 L923 47 L907 74 Z" stroke-width="4"')}
                ${paintable('path', 'd="M74 118 Q69 80 112 77 Q120 43 154 50 Q188 37 201 76 Q239 82 228 118 Q188 132 150 125 Q108 132 74 118 Z" stroke-width="5"')}
                ${paintable('path', 'd="M632 86 Q628 57 661 55 Q667 29 693 34 Q719 24 729 54 Q758 59 750 86 Q719 96 690 91 Q658 96 632 86 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 470 L150 392 L300 448 L470 368 L640 440 L810 380 L1000 448 L1000 620 L0 620 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 590 Q220 548 470 582 T1000 578 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M478 430 C420 372 350 330 262 306 L278 272 C372 300 448 348 502 404 Z" stroke-width="7"')}
                ${paintable('path', 'd="M500 408 C566 344 650 302 748 282 L762 318 C664 342 584 388 524 442 Z" stroke-width="7"')}
                ${paintable('path', 'd="M486 392 C462 326 452 258 464 196 L500 196 C506 264 510 330 512 394 Z" stroke-width="7"')}
                ${paintable('path', 'd="M428 700 C440 612 436 520 456 448 C466 412 486 392 502 392 C522 392 536 418 538 458 C540 540 556 622 578 700 Q502 724 428 700 Z" stroke-width="8"')}
                ${paintable('ellipse', 'cx="300" cy="268" rx="150" ry="92" transform="rotate(-8 300 268)" stroke-width="7"')}
                ${paintable('ellipse', 'cx="500" cy="196" rx="175" ry="105" transform="rotate(0 500 196)" stroke-width="7"')}
                ${paintable('ellipse', 'cx="706" cy="262" rx="155" ry="94" transform="rotate(8 706 262)" stroke-width="7"')}
                ${paintable('ellipse', 'cx="402" cy="300" rx="128" ry="78" transform="rotate(-14 402 300)" stroke-width="6"')}
                ${paintable('ellipse', 'cx="612" cy="302" rx="130" ry="80" transform="rotate(14 612 302)" stroke-width="6"')}
                ${paintable('ellipse', 'cx="500" cy="286" rx="142" ry="82" transform="rotate(0 500 286)" stroke-width="6"')}
                ${paintable('circle', 'cx="238" cy="232" r="42" stroke-width="5"')}
                ${paintable('circle', 'cx="356" cy="176" r="46" stroke-width="5"')}
                ${paintable('circle', 'cx="548" cy="132" r="48" stroke-width="5"')}
                ${paintable('circle', 'cx="668" cy="182" r="44" stroke-width="5"')}
                ${paintable('circle', 'cx="786" cy="238" r="40" stroke-width="5"')}
                ${paintable('circle', 'cx="448" cy="238" r="40" stroke-width="5"')}
                ${paintable('circle', 'cx="590" cy="252" r="38" stroke-width="5"')}
                ${detail('path', 'd="M636 330 L620 486 M706 318 L716 486" stroke-width="5"')}
                ${paintable('path', 'd="M596 486 L740 486 L732 516 L604 516 Z" stroke-width="6"')}
                ${paintable('path', 'd="M452 692 Q390 662 322 664 L330 696 Q398 700 462 720 Z" stroke-width="6"')}
                ${paintable('path', 'd="M540 692 Q606 660 678 662 L686 694 Q612 700 552 720 Z" stroke-width="6"')}
                ${paintable('path', 'd="M486 706 Q500 668 518 706 Q502 728 486 706 Z" stroke-width="5"')}
                ${paintable('path', 'd="M112 712 L138 678 L184 673 L228 700 L211 712 Z" stroke-width="5"')}
                ${paintable('path', 'd="M762 706 L792 666 L844 660 L894 692 L874 706 Z" stroke-width="5"')}
                ${paintable('path', 'd="M858 728 L878 702 L913 698 L946 719 L933 728 Z" stroke-width="5"')}
                ${paintable('path', 'd="M96 724 Q82 682 70 666 Q90 690 94 724 Q98 672 104 652 Q112 684 110 724 Q120 686 134 672 Q124 700 120 724 Z" stroke-width="4"')}
                ${paintable('path', 'd="M742 736 Q729 698 719 684 Q737 705 740 736 Q744 689 749 671 Q756 700 755 736 Q764 702 776 689 Q767 714 764 736 Z" stroke-width="4"')}
                ${paintable('path', 'd="M884 742 Q873 708 863 696 Q879 715 882 742 Q886 700 890 684 Q897 710 895 742 Q903 712 914 700 Q906 723 903 742 Z" stroke-width="4"')}
                ${paintable('path', 'd="M252 740 Q240 704 230 691 Q247 711 250 740 Q254 696 259 679 Q266 706 264 740 Q272 708 284 696 Q276 720 272 740 Z" stroke-width="4"')}
                ${paintable('circle', 'cx="150" cy="668" r="13" stroke-width="4"')}
                ${paintable('circle', 'cx="196" cy="684" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="812" cy="660" r="12" stroke-width="4"')}
                ${detail('path', 'd="M474 470 Q492 540 476 620 M512 460 Q500 540 522 632 M330 262 Q380 238 430 258 M560 210 Q620 188 676 214" stroke-width="4"')}
            `)
        },
        lago: {
            name: 'Lago', icon: 'bi bi-water', label: 'Lago — espelho do céu',
            svg: scene(`
                ${paintable('circle', 'cx="128" cy="104" r="46" stroke-width="6"')}
                ${paintable('path', 'd="M348 104 Q344 68 384 66 Q392 34 424 40 Q456 28 468 64 Q504 70 494 104 Q456 117 420 110 Q380 117 348 104 Z" stroke-width="5"')}
                ${paintable('path', 'd="M720 92 Q716 49 763 46 Q773 8 811 16 Q849 2 863 44 Q906 52 893 92 Q849 107 806 100 Q758 107 720 92 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 330 L150 238 L286 312 L430 214 L590 316 L742 232 L1000 330 L1000 430 L0 430 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 402 Q250 372 500 398 T1000 396 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 540 Q240 506 500 534 T1000 530 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 668 Q260 636 520 662 T1000 658 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('ellipse', 'cx="210" cy="472" rx="88" ry="16" transform="rotate(0 210 472)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="560" cy="492" rx="110" ry="18" transform="rotate(0 560 492)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="812" cy="462" rx="76" ry="14" transform="rotate(0 812 462)" stroke-width="4"')}
                ${paintable('path', 'd="M286 606 Q340 572 392 600 Q398 632 348 644 Q292 640 286 606 Z M348 612 L392 600 L356 626 Z" stroke-width="5"')}
                ${paintable('path', 'd="M610 626 Q662 596 712 622 Q716 652 668 662 Q616 656 610 626 Z M668 632 L712 622 L676 646 Z" stroke-width="5"')}
                ${paintable('path', 'd="M452 692 Q500 664 548 688 Q550 716 504 724 Q456 718 452 692 Z" stroke-width="5"')}
                ${paintable('ellipse', 'cx="352" cy="564" rx="11" ry="19" transform="rotate(0 352 564)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="369" cy="574" rx="11" ry="19" transform="rotate(60 369 574)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="369" cy="594" rx="11" ry="19" transform="rotate(120 369 594)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="352" cy="604" rx="11" ry="19" transform="rotate(180 352 604)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="335" cy="594" rx="11" ry="19" transform="rotate(240 335 594)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="335" cy="574" rx="11" ry="19" transform="rotate(300 335 574)" stroke-width="4"')}
                ${paintable('circle', 'cx="352" cy="584" r="10" stroke-width="4"')}
                ${paintable('ellipse', 'cx="672" cy="590" rx="9" ry="16" transform="rotate(0 672 590)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="686" cy="598" rx="9" ry="16" transform="rotate(60 686 598)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="686" cy="614" rx="9" ry="16" transform="rotate(120 686 614)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="672" cy="622" rx="9" ry="16" transform="rotate(180 672 622)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="658" cy="614" rx="9" ry="16" transform="rotate(240 658 614)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="658" cy="598" rx="9" ry="16" transform="rotate(300 658 598)" stroke-width="4"')}
                ${paintable('circle', 'cx="672" cy="606" r="8" stroke-width="4"')}
                ${paintable('path', 'd="M92 520 Q86 420 104 338 Q122 424 116 520 Z" stroke-width="5"')}
                ${paintable('ellipse', 'cx="104" cy="322" rx="15" ry="42" transform="rotate(0 104 322)" stroke-width="5"')}
                ${paintable('path', 'd="M146 528 Q150 438 176 372 Q186 452 170 528 Z" stroke-width="5"')}
                ${paintable('ellipse', 'cx="178" cy="356" rx="14" ry="38" transform="rotate(8 178 356)" stroke-width="5"')}
                ${paintable('path', 'd="M884 524 Q878 424 896 344 Q914 430 908 524 Z" stroke-width="5"')}
                ${paintable('ellipse', 'cx="896" cy="328" rx="15" ry="42" transform="rotate(0 896 328)" stroke-width="5"')}
                ${paintable('path', 'd="M934 532 Q940 448 964 388 Q974 464 956 532 Z" stroke-width="5"')}
                ${paintable('path', 'd="M470 520 Q430 478 486 452 Q560 430 606 472 Q620 512 560 532 Q500 544 470 520 Z" stroke-width="7"')}
                ${paintable('path', 'd="M586 470 Q640 430 636 372 Q634 338 664 322 L700 344 Q668 356 664 392 Q660 448 612 486 Z" stroke-width="6"')}
                ${paintable('path', 'd="M690 330 L772 356 L694 366 Q678 346 690 330 Z" stroke-width="5"')}
                ${paintable('path', 'd="M492 486 Q548 452 600 478 Q566 522 500 520 Q478 506 492 486 Z" stroke-width="5"')}
                ${paintable('path', 'd="M474 502 Q424 486 388 446 Q446 446 492 478 Z" stroke-width="5"')}
                ${detail('path', 'd="M520 534 L514 620 M514 620 l-24 16 m24 -16 l4 24 m-4 -24 l28 12 M566 532 L580 618 M580 618 l-26 14 m26 -14 l2 24 m-2 -24 l30 10" stroke-width="5"')}
                ${paintable('circle', 'cx="662" cy="340" r="7" stroke-width="3"')}
                ${paintable('path', 'd="M184 724 L208 694 L252 690 L292 714 L276 724 Z" stroke-width="5"')}
                ${paintable('path', 'd="M728 720 L756 686 L806 681 L852 708 L833 720 Z" stroke-width="5"')}
                ${paintable('path', 'd="M120 742 Q107 704 97 690 Q115 711 118 742 Q122 695 127 677 Q134 706 133 742 Q142 708 154 695 Q145 720 142 742 Z" stroke-width="4"')}
                ${paintable('path', 'd="M900 746 Q888 710 878 697 Q895 717 898 746 Q902 702 907 685 Q914 712 912 746 Q920 714 932 702 Q924 726 920 746 Z" stroke-width="4"')}
                ${detail('path', 'd="M60 452 Q150 436 240 452 M700 560 Q800 542 900 560 M120 640 Q220 622 320 640" stroke-width="4"')}
            `)
        },
        ceu: {
            name: 'Céu', icon: 'bi bi-cloud-sun', label: 'Céu — o espaço entre as coisas',
            svg: scene(`
                ${paintable('circle', 'cx="140" cy="128" r="54" stroke-width="6"')}
                ${paintable('path', 'd="M203 120 L238 128 L203 136 Z" stroke-width="4"')}
                ${paintable('path', 'd="M191 167 L209 197 L179 179 Z" stroke-width="4"')}
                ${paintable('path', 'd="M148 191 L140 226 L132 191 Z" stroke-width="4"')}
                ${paintable('path', 'd="M101 179 L71 197 L89 167 Z" stroke-width="4"')}
                ${paintable('path', 'd="M77 136 L42 128 L77 120 Z" stroke-width="4"')}
                ${paintable('path', 'd="M89 89 L71 59 L101 77 Z" stroke-width="4"')}
                ${paintable('path', 'd="M132 65 L140 30 L148 65 Z" stroke-width="4"')}
                ${paintable('path', 'd="M179 77 L209 59 L191 89 Z" stroke-width="4"')}
                ${paintable('path', 'd="M170 560 A330 330 0 0 1 830 560 L792 560 A292 292 0 0 0 208 560 Z" stroke-width="5"')}
                ${paintable('path', 'd="M208 560 A292 292 0 0 1 792 560 L754 560 A254 254 0 0 0 246 560 Z" stroke-width="5"')}
                ${paintable('path', 'd="M246 560 A254 254 0 0 1 754 560 L716 560 A216 216 0 0 0 284 560 Z" stroke-width="5"')}
                ${paintable('path', 'd="M284 560 A216 216 0 0 1 716 560 L678 560 A178 178 0 0 0 322 560 Z" stroke-width="5"')}
                ${paintable('path', 'd="M258 150 Q254 114 294 112 Q302 80 334 86 Q366 74 378 110 Q414 116 404 150 Q366 163 330 156 Q290 163 258 150 Z" stroke-width="5"')}
                ${paintable('path', 'd="M661 128 Q656 88 702 85 Q710 49 746 56 Q782 42 796 83 Q836 90 825 128 Q782 142 742 135 Q697 142 661 128 Z" stroke-width="5"')}
                ${paintable('path', 'd="M410 560 Q405 515 455 512 Q465 472 505 480 Q545 465 560 510 Q605 518 592 560 Q545 576 500 568 Q450 576 410 560 Z" stroke-width="5"')}
                ${paintable('path', 'd="M104 512 Q100 476 140 474 Q148 442 180 448 Q212 436 224 472 Q260 478 250 512 Q212 525 176 518 Q136 525 104 512 Z" stroke-width="5"')}
                ${paintable('path', 'd="M754 516 Q749 478 792 475 Q800 441 834 448 Q868 435 881 474 Q919 480 908 516 Q868 530 830 523 Q788 530 754 516 Z" stroke-width="5"')}
                ${paintable('path', 'd="M742 238 L806 322 L742 438 L678 322 Z" stroke-width="6"')}
                ${paintable('path', 'd="M742 238 L806 322 L742 322 Z" stroke-width="5"')}
                ${paintable('path', 'd="M742 438 L678 322 L742 322 Z" stroke-width="5"')}
                ${detail('path', 'd="M742 438 Q700 510 736 566 Q770 618 724 676" stroke-width="4"')}
                ${paintable('path', 'd="M716 500 L754 486 L750 522 Z" stroke-width="4"')}
                ${paintable('path', 'd="M736 566 L774 552 L768 590 Z" stroke-width="4"')}
                ${paintable('path', 'd="M716 632 L754 620 L748 656 Z" stroke-width="4"')}
                ${paintable('path', 'd="M386 120 Q406 100 420 118 Q434 100 454 120 Q436 124 420 130 Q404 124 386 120 Z" stroke-width="4"')}
                ${paintable('path', 'd="M493 84 Q509 68 520 82 Q531 68 547 84 Q533 87 520 92 Q507 87 493 84 Z" stroke-width="4"')}
                ${paintable('path', 'd="M588 150 Q602 136 612 149 Q622 136 636 150 Q623 153 612 157 Q601 153 588 150 Z" stroke-width="4"')}
                ${paintable('path', 'd="M0 612 Q220 552 460 600 T1000 592 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 692 Q260 650 540 684 T1000 680 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M118 668 L118 588 L226 588 L226 668 Z" stroke-width="6"')}
                ${paintable('path', 'd="M96 592 L172 528 L248 592 Z" stroke-width="6"')}
                ${paintable('path', 'd="M152 668 L152 618 Q172 600 192 618 L192 668 Z" stroke-width="5"')}
                ${paintable('path', 'd="M196 606 L218 606 L218 630 L196 630 Z" stroke-width="4"')}
                ${paintable('path', 'd="M842 682 L852 612 L872 612 L882 682 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="862" cy="566" r="58" stroke-width="6"')}
                ${paintable('circle', 'cx="820" cy="592" r="40" stroke-width="5"')}
                ${paintable('circle', 'cx="906" cy="592" r="40" stroke-width="5"')}
                ${paintable('path', 'd="M330 726 Q316 684 304 668 Q324 692 328 726 Q332 674 338 654 Q346 686 344 726 Q354 688 368 674 Q358 702 354 726 Z" stroke-width="4"')}
                ${paintable('path', 'd="M620 736 Q607 698 597 684 Q615 705 618 736 Q622 689 627 671 Q634 700 633 736 Q642 702 654 689 Q645 714 642 736 Z" stroke-width="4"')}
                ${paintable('circle', 'cx="420" cy="700" r="12" stroke-width="4"')}
                ${paintable('circle', 'cx="470" cy="716" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="700" cy="706" r="12" stroke-width="4"')}
            `)
        },
        igreja: {
            name: 'Igreja', icon: 'bi bi-building', label: 'Igreja — pedra, sino e memória',
            svg: scene(`
                ${paintable('circle', 'cx="882" cy="104" r="44" stroke-width="6"')}
                ${paintable('path', 'd="M78 104 Q74 68 114 66 Q122 34 154 40 Q186 28 198 64 Q234 70 224 104 Q186 117 150 110 Q110 117 78 104 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 430 L170 330 L330 408 L520 300 L700 404 L860 322 L1000 402 L1000 560 L0 560 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 606 Q260 566 520 596 T1000 592 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M360 620 L360 360 L760 360 L760 620 Z" stroke-width="8"')}
                ${paintable('path', 'd="M332 364 L560 252 L788 364 Z" stroke-width="7"')}
                ${paintable('path', 'd="M420 364 L560 292 L700 364 Z" stroke-width="5"')}
                ${paintable('path', 'd="M196 620 L196 300 L360 300 L360 620 Z" stroke-width="8"')}
                ${paintable('path', 'd="M176 304 L278 196 L380 304 Z" stroke-width="7"')}
                ${paintable('path', 'd="M268 196 L268 150 L288 150 L288 196 Z" stroke-width="5"')}
                ${paintable('path', 'd="M271 108 L285 108 L285 132 L309 132 L309 146 L285 146 L285 154 L271 154 L271 146 L247 146 L247 132 L271 132 Z" stroke-width="5"')}
                ${paintable('path', 'd="M232 430 L232 356 Q278 318 324 356 L324 430 Z" stroke-width="6"')}
                ${paintable('path', 'd="M252 414 Q252 366 278 352 Q304 366 304 414 L314 428 L242 428 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="278" cy="442" r="12" stroke-width="4"')}
                ${paintable('path', 'd="M500 620 L500 486 Q560 430 620 486 L620 620 Z" stroke-width="7"')}
                ${paintable('path', 'd="M560 462 L620 486 L620 620 L560 620 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="544" cy="556" r="8" stroke-width="3"')}
                ${paintable('circle', 'cx="576" cy="556" r="8" stroke-width="3"')}
                ${paintable('path', 'd="M404 520 L404 438 Q432 410 460 438 L460 520 Z" stroke-width="5"')}
                ${paintable('path', 'd="M660 520 L660 438 Q688 410 716 438 L716 520 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="560" cy="392" r="30" stroke-width="5"')}
                ${paintable('path', 'd="M470 620 L650 620 L672 650 L448 650 Z" stroke-width="5"')}
                ${paintable('path', 'd="M432 652 L688 652 L714 686 L406 686 Z" stroke-width="5"')}
                ${paintable('path', 'd="M392 688 L728 688 L758 724 L362 724 Z" stroke-width="5"')}
                ${paintable('path', 'd="M800 668 L800 606 L810 592 L820 606 L820 668 Z" stroke-width="4"')}
                ${paintable('path', 'd="M836 668 L836 606 L846 592 L856 606 L856 668 Z" stroke-width="4"')}
                ${paintable('path', 'd="M872 668 L872 606 L882 592 L892 606 L892 668 Z" stroke-width="4"')}
                ${paintable('path', 'd="M908 668 L908 606 L918 592 L928 606 L928 668 Z" stroke-width="4"')}
                ${paintable('path', 'd="M944 668 L944 606 L954 592 L964 606 L964 668 Z" stroke-width="4"')}
                ${detail('path', 'd="M792 624 L972 624 M792 648 L972 648" stroke-width="4"')}
                ${paintable('path', 'd="M96 700 L96 520 Q96 488 122 488 Q148 488 148 520 L148 700 Z" stroke-width="6"')}
                ${paintable('path', 'd="M148 590 L186 590 L186 528 Q186 504 206 504 Q226 504 226 528 L226 622 Q226 648 196 648 L148 648 Z" stroke-width="5"')}
                ${paintable('path', 'd="M252 724 L274 696 L312 692 L348 714 L334 724 Z" stroke-width="5"')}
                ${paintable('path', 'd="M856 736 Q842 694 830 678 Q850 702 854 736 Q858 684 864 664 Q872 696 870 736 Q880 698 894 684 Q884 712 880 736 Z" stroke-width="4"')}
                ${paintable('path', 'd="M120 742 Q108 706 98 693 Q115 713 118 742 Q122 698 127 681 Q134 708 132 742 Q140 710 152 698 Q144 722 140 742 Z" stroke-width="4"')}
                ${detail('path', 'd="M386 430 L470 430 M386 560 L470 560 M650 430 L734 430 M226 500 L330 500 M226 560 L330 560" stroke-width="3"')}
            `)
        },
        aves: {
            name: 'Aves', icon: 'bi bi-feather', label: 'Aves — quando o horizonte chama',
            svg: scene(`
                ${paintable('path', 'd="M107 96 Q104 64 138 62 Q146 34 174 40 Q202 30 212 61 Q244 67 234 96 Q202 107 170 102 Q135 107 107 96 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="884" cy="96" r="40" stroke-width="5"')}
                ${paintable('path', 'd="M0 640 Q260 596 520 630 T1000 622 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M40 520 Q360 462 700 496 Q860 512 980 470 L990 506 Q820 556 620 540 Q330 516 52 556 Z" stroke-width="8"')}
                ${paintable('path', 'd="M300 500 Q360 430 452 398 L468 430 Q390 468 340 522 Z" stroke-width="6"')}
                ${paintable('ellipse', 'cx="120" cy="440" rx="42" ry="17" transform="rotate(-30 120 440)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="210" cy="404" rx="42" ry="17" transform="rotate(20 210 404)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="330" cy="372" rx="42" ry="17" transform="rotate(-18 330 372)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="560" cy="380" rx="42" ry="17" transform="rotate(24 560 380)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="700" cy="402" rx="42" ry="17" transform="rotate(-24 700 402)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="836" cy="430" rx="42" ry="17" transform="rotate(18 836 430)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="916" cy="380" rx="42" ry="17" transform="rotate(-30 916 380)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="640" cy="330" rx="42" ry="17" transform="rotate(40 640 330)" stroke-width="4"')}
                ${paintable('path', 'd="M302 260 Q290 370 354 418 Q422 392 418 292 Q412 228 354 216 Q312 222 302 260 Z" stroke-width="7"')}
                ${paintable('circle', 'cx="394" cy="204" r="46" stroke-width="6"')}
                ${paintable('path', 'd="M430 184 Q488 196 478 242 Q456 218 428 218 Z" stroke-width="6"')}
                ${paintable('path', 'd="M426 228 Q464 234 452 262 Q430 254 422 242 Z" stroke-width="5"')}
                ${paintable('path', 'd="M322 270 Q366 294 404 266 Q400 308 358 324 Q320 308 322 270 Z" stroke-width="5"')}
                ${paintable('path', 'd="M322 304 Q366 328 404 300 Q400 342 358 358 Q320 342 322 304 Z" stroke-width="5"')}
                ${paintable('path', 'd="M322 338 Q366 362 404 334 Q400 376 358 392 Q320 376 322 338 Z" stroke-width="5"')}
                ${paintable('path', 'd="M322 372 Q366 396 404 368 Q400 410 358 426 Q320 410 322 372 Z" stroke-width="5"')}
                ${paintable('path', 'd="M316 404 L344 404 L312 568 Q330 582 336 562 Z" stroke-width="5"')}
                ${paintable('path', 'd="M346 404 L374 404 L342 568 Q360 582 366 562 Z" stroke-width="5"')}
                ${paintable('path', 'd="M376 404 L404 404 L372 568 Q390 582 396 562 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="404" cy="196" r="8" stroke-width="3"')}
                ${paintable('path', 'd="M642 287 Q633 377 685 417 Q741 395 738 313 Q733 261 685 251 Q651 256 642 287 Z" stroke-width="7"')}
                ${paintable('circle', 'cx="662" cy="241" r="38" stroke-width="6"')}
                ${paintable('path', 'd="M633 225 Q585 235 593 272 Q611 253 634 253 Z" stroke-width="6"')}
                ${paintable('path', 'd="M636 261 Q605 266 615 289 Q633 282 639 272 Z" stroke-width="5"')}
                ${paintable('path', 'd="M659 295 Q695 315 726 292 Q723 327 688 340 Q657 327 659 295 Z" stroke-width="5"')}
                ${paintable('path', 'd="M659 323 Q695 343 726 320 Q723 354 688 368 Q657 354 659 323 Z" stroke-width="5"')}
                ${paintable('path', 'd="M659 351 Q695 371 726 348 Q723 382 688 395 Q657 382 659 351 Z" stroke-width="5"')}
                ${paintable('path', 'd="M659 379 Q695 399 726 376 Q723 410 688 423 Q657 410 659 379 Z" stroke-width="5"')}
                ${paintable('path', 'd="M654 405 L677 405 L651 540 Q665 551 670 535 Z" stroke-width="5"')}
                ${paintable('path', 'd="M679 405 L701 405 L675 540 Q690 551 695 535 Z" stroke-width="5"')}
                ${paintable('path', 'd="M703 405 L726 405 L700 540 Q715 551 720 535 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="654" cy="235" r="7" stroke-width="3"')}
                ${paintable('path', 'd="M742 548 Q830 506 918 548 Q900 612 830 620 Q760 612 742 548 Z" stroke-width="6"')}
                ${paintable('ellipse', 'cx="796" cy="540" rx="30" ry="22" transform="rotate(-12 796 540)" stroke-width="5"')}
                ${paintable('ellipse', 'cx="848" cy="534" rx="30" ry="22" transform="rotate(10 848 534)" stroke-width="5"')}
                ${paintable('ellipse', 'cx="822" cy="556" rx="28" ry="20" transform="rotate(0 822 556)" stroke-width="5"')}
                ${detail('path', 'd="M758 576 Q830 600 902 576 M776 596 Q830 614 884 596" stroke-width="4"')}
                ${paintable('path', 'd="M140 726 Q126 684 114 668 Q134 692 138 726 Q142 674 148 654 Q156 686 154 726 Q164 688 178 674 Q168 702 164 726 Z" stroke-width="4"')}
                ${paintable('path', 'd="M520 736 Q507 698 497 684 Q515 705 518 736 Q522 689 527 671 Q534 700 533 736 Q542 702 554 689 Q545 714 542 736 Z" stroke-width="4"')}
                ${paintable('ellipse', 'cx="150" cy="622" rx="10" ry="17" transform="rotate(0 150 622)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="166" cy="631" rx="10" ry="17" transform="rotate(60 166 631)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="166" cy="649" rx="10" ry="17" transform="rotate(120 166 649)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="150" cy="658" rx="10" ry="17" transform="rotate(180 150 658)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="134" cy="649" rx="10" ry="17" transform="rotate(240 134 649)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="134" cy="631" rx="10" ry="17" transform="rotate(300 134 631)" stroke-width="4"')}
                ${paintable('circle', 'cx="150" cy="640" r="9" stroke-width="4"')}
            `)
        },
        canhao: {
            name: 'Canhão', icon: 'bi bi-shield', label: 'Canhão — ferro que guarda histórias',
            svg: scene(`
                ${paintable('circle', 'cx="118" cy="104" r="44" stroke-width="6"')}
                ${paintable('path', 'd="M748 96 Q744 60 784 58 Q792 26 824 32 Q856 20 868 56 Q904 62 894 96 Q856 109 820 102 Q780 109 748 96 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 420 L180 322 L350 400 L540 296 L720 398 L880 320 L1000 392 L1000 560 L0 560 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 620 Q280 578 560 608 T1000 604 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M828 470 L840 470 L840 210 L828 210 Z" stroke-width="5"')}
                ${paintable('path', 'd="M840 214 Q900 186 958 218 Q900 246 840 252 Z" stroke-width="5"')}
                ${paintable('path', 'd="M892 204 L898 218 L912 224 L898 230 L892 244 L886 230 L872 224 L886 218 Z" stroke-width="4"')}
                ${paintable('circle', 'cx="330" cy="576" r="118" stroke-width="8"')}
                ${paintable('circle', 'cx="330" cy="576" r="84" stroke-width="6"')}
                ${paintable('circle', 'cx="330" cy="576" r="30" stroke-width="6"')}
                ${paintable('circle', 'cx="640" cy="592" r="92" stroke-width="8"')}
                ${paintable('circle', 'cx="640" cy="592" r="62" stroke-width="6"')}
                ${paintable('circle', 'cx="640" cy="592" r="24" stroke-width="6"')}
                ${detail('path', 'd="M330 458 L330 694 M212 576 L448 576 M247 493 L413 659 M413 493 L247 659 M640 500 L640 684 M548 592 L732 592 M575 527 L705 657 M705 527 L575 657" stroke-width="5"')}
                ${paintable('path', 'd="M300 520 L150 668 L196 696 L372 560 Z" stroke-width="7"')}
                ${paintable('path', 'd="M430 500 L760 560 L748 612 L420 560 Z" stroke-width="6"')}
                ${paintable('path', 'd="M300 470 Q430 430 560 452 L580 540 Q430 570 310 548 Z" stroke-width="7"')}
                ${paintable('path', 'd="M268 452 Q300 398 380 382 L760 268 Q812 258 826 300 Q838 344 788 362 L430 478 Q320 496 268 452 Z" stroke-width="8"')}
                ${paintable('path', 'd="M760 268 Q812 258 826 300 Q838 344 788 362 L742 374 Q724 316 760 268 Z" stroke-width="7"')}
                ${paintable('ellipse', 'cx="820" cy="314" rx="26" ry="48" transform="rotate(14 820 314)" stroke-width="6"')}
                ${paintable('path', 'd="M420 368 L462 356 L486 448 L442 462 Z" stroke-width="6"')}
                ${paintable('path', 'd="M580 322 L620 310 L644 400 L602 414 Z" stroke-width="6"')}
                ${paintable('circle', 'cx="282" cy="430" r="34" stroke-width="6"')}
                ${paintable('circle', 'cx="150" cy="690" r="34" stroke-width="6"')}
                ${paintable('circle', 'cx="222" cy="690" r="34" stroke-width="6"')}
                ${paintable('circle', 'cx="186" cy="632" r="34" stroke-width="6"')}
                ${paintable('circle', 'cx="858" cy="696" r="36" stroke-width="6"')}
                ${paintable('circle', 'cx="930" cy="696" r="36" stroke-width="6"')}
                ${paintable('circle', 'cx="894" cy="636" r="36" stroke-width="6"')}
                ${paintable('path', 'd="M520 736 Q506 694 494 678 Q514 702 518 736 Q522 684 528 664 Q536 696 534 736 Q544 698 558 684 Q548 712 544 736 Z" stroke-width="4"')}
                ${paintable('path', 'd="M70 742 Q58 706 48 693 Q65 713 68 742 Q72 698 77 681 Q84 708 82 742 Q90 710 102 698 Q94 722 90 742 Z" stroke-width="4"')}
                ${paintable('path', 'd="M424 726 L445 700 L482 696 L516 717 L502 726 Z" stroke-width="5"')}
            `)
        },
        mandacaru: {
            name: 'Mandacaru', icon: 'bi bi-flower1', label: 'Mandacaru — flores no chão seco',
            svg: scene(`
                ${paintable('circle', 'cx="856" cy="112" r="50" stroke-width="6"')}
                ${paintable('path', 'd="M915 104 L946 112 L915 120 Z" stroke-width="4"')}
                ${paintable('path', 'd="M904 149 L920 176 L893 160 Z" stroke-width="4"')}
                ${paintable('path', 'd="M864 171 L856 202 L848 171 Z" stroke-width="4"')}
                ${paintable('path', 'd="M819 160 L792 176 L808 149 Z" stroke-width="4"')}
                ${paintable('path', 'd="M797 120 L766 112 L797 104 Z" stroke-width="4"')}
                ${paintable('path', 'd="M808 75 L792 48 L819 64 Z" stroke-width="4"')}
                ${paintable('path', 'd="M848 53 L856 22 L864 53 Z" stroke-width="4"')}
                ${paintable('path', 'd="M893 64 L920 48 L904 75 Z" stroke-width="4"')}
                ${paintable('path', 'd="M0 452 L190 362 L370 432 L570 340 L760 428 L1000 356 L1000 560 L0 560 Z" stroke-width="5"')}
                ${paintable('path', 'd="M0 646 Q260 606 540 638 T1000 634 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M368 520 L268 520 L268 380 Q268 332 316 332 Q364 332 364 380 L364 452 L368 452 Z" stroke-width="8"')}
                ${paintable('path', 'd="M532 452 L640 452 L640 348 Q640 300 688 300 Q736 300 736 348 L736 548 Q736 600 676 600 L532 600 Z" stroke-width="8"')}
                ${paintable('path', 'd="M368 712 L368 250 Q368 192 450 192 Q532 192 532 250 L532 712 Z" stroke-width="9"')}
                ${detail('path', 'd="M408 240 L408 700 M450 224 L450 706 M492 240 L492 700 M316 380 L316 500 M688 348 L688 580" stroke-width="3"')}
                ${detail('path', 'd="M408 320 l-18 -12 m18 72 l-20 -10 m20 84 l-18 -12 m18 84 l-20 -10 M492 330 l18 -12 m-18 78 l20 -10 m-20 84 l18 -12 m-18 78 l20 -10 M450 280 l-16 -14 m16 90 l18 -14 m-18 96 l-16 -14 m16 96 l18 -14" stroke-width="3"')}
                ${paintable('ellipse', 'cx="450" cy="117" rx="18" ry="32" transform="rotate(0 450 117)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="479" cy="134" rx="18" ry="32" transform="rotate(60 479 134)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="479" cy="166" rx="18" ry="32" transform="rotate(120 479 166)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="450" cy="183" rx="18" ry="32" transform="rotate(180 450 183)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="421" cy="166" rx="18" ry="32" transform="rotate(240 421 166)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="421" cy="134" rx="18" ry="32" transform="rotate(300 421 134)" stroke-width="4"')}
                ${paintable('circle', 'cx="450" cy="150" r="17" stroke-width="4"')}
                ${paintable('ellipse', 'cx="688" cy="231" rx="15" ry="26" transform="rotate(0 688 231)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="711" cy="244" rx="15" ry="26" transform="rotate(60 711 244)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="711" cy="272" rx="15" ry="26" transform="rotate(120 711 272)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="688" cy="285" rx="15" ry="26" transform="rotate(180 688 285)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="665" cy="272" rx="15" ry="26" transform="rotate(240 665 272)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="665" cy="244" rx="15" ry="26" transform="rotate(300 665 244)" stroke-width="4"')}
                ${paintable('circle', 'cx="688" cy="258" r="14" stroke-width="4"')}
                ${paintable('ellipse', 'cx="316" cy="266" rx="14" ry="24" transform="rotate(0 316 266)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="338" cy="279" rx="14" ry="24" transform="rotate(60 338 279)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="338" cy="305" rx="14" ry="24" transform="rotate(120 338 305)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="316" cy="318" rx="14" ry="24" transform="rotate(180 316 318)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="294" cy="305" rx="14" ry="24" transform="rotate(240 294 305)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="294" cy="279" rx="14" ry="24" transform="rotate(300 294 279)" stroke-width="4"')}
                ${paintable('circle', 'cx="316" cy="292" r="13" stroke-width="4"')}
                ${paintable('path', 'd="M520 268 Q544 226 568 268 Q556 296 532 292 Q514 288 520 268 Z" stroke-width="5"')}
                ${paintable('path', 'd="M356 330 Q376 296 396 330 Q386 354 366 350 Q350 346 356 330 Z" stroke-width="5"')}
                ${paintable('ellipse', 'cx="176" cy="616" rx="52" ry="78" transform="rotate(0 176 616)" stroke-width="6"')}
                ${paintable('ellipse', 'cx="116" cy="646" rx="40" ry="58" transform="rotate(-14 116 646)" stroke-width="6"')}
                ${paintable('ellipse', 'cx="238" cy="646" rx="40" ry="58" transform="rotate(14 238 646)" stroke-width="6"')}
                ${paintable('path', 'd="M612 700 Q690 664 776 682 Q830 694 820 716 Q760 738 668 728 Q612 724 612 700 Z" stroke-width="6"')}
                ${paintable('path', 'd="M796 682 Q846 664 878 688 Q850 714 804 714 Z" stroke-width="6"')}
                ${paintable('path', 'd="M624 706 Q556 724 500 714 Q556 688 618 688 Z" stroke-width="5"')}
                ${paintable('path', 'd="M664 724 L640 752 L676 754 L692 730 Z" stroke-width="5"')}
                ${paintable('path', 'd="M776 722 L762 752 L798 752 L802 726 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="838" cy="690" r="7" stroke-width="3"')}
                ${paintable('path', 'd="M248 730 L271 700 L313 696 L352 720 L336 730 Z" stroke-width="5"')}
                ${paintable('path', 'd="M836 742 L858 716 L896 712 L932 733 L918 742 Z" stroke-width="5"')}
                ${paintable('path', 'd="M96 742 Q83 704 73 690 Q91 711 94 742 Q98 695 103 677 Q110 706 109 742 Q118 708 130 695 Q121 720 118 742 Z" stroke-width="4"')}
                ${paintable('path', 'd="M930 736 Q918 700 908 687 Q925 707 928 736 Q932 692 937 675 Q944 702 942 736 Q950 704 962 692 Q954 716 950 736 Z" stroke-width="4"')}
            `)
        },
        serra: {
            name: 'Serra', icon: 'bi bi-triangle', label: 'Serra — caminho entre camadas',
            svg: scene(`
                ${paintable('circle', 'cx="132" cy="112" r="50" stroke-width="6"')}
                ${paintable('path', 'd="M191 104 L224 112 L191 120 Z" stroke-width="4"')}
                ${paintable('path', 'd="M180 149 L197 177 L169 160 Z" stroke-width="4"')}
                ${paintable('path', 'd="M140 171 L132 204 L124 171 Z" stroke-width="4"')}
                ${paintable('path', 'd="M95 160 L67 177 L84 149 Z" stroke-width="4"')}
                ${paintable('path', 'd="M73 120 L40 112 L73 104 Z" stroke-width="4"')}
                ${paintable('path', 'd="M84 75 L67 47 L95 64 Z" stroke-width="4"')}
                ${paintable('path', 'd="M124 53 L132 20 L140 53 Z" stroke-width="4"')}
                ${paintable('path', 'd="M169 64 L197 47 L180 75 Z" stroke-width="4"')}
                ${paintable('path', 'd="M358 104 Q354 68 394 66 Q402 34 434 40 Q466 28 478 64 Q514 70 504 104 Q466 117 430 110 Q390 117 358 104 Z" stroke-width="5"')}
                ${paintable('path', 'd="M719 92 Q714 52 760 49 Q768 13 804 20 Q840 6 854 47 Q894 54 883 92 Q840 106 800 99 Q755 106 719 92 Z" stroke-width="5"')}
                ${paintable('path', 'd="M589 170 Q607 152 620 168 Q633 152 651 170 Q634 174 620 179 Q606 174 589 170 Z" stroke-width="4"')}
                ${paintable('path', 'd="M682 132 Q696 118 706 131 Q716 118 730 132 Q717 135 706 139 Q695 135 682 132 Z" stroke-width="4"')}
                ${paintable('path', 'd="M0 470 L220 300 L420 430 L620 262 L820 420 L1000 320 L1000 620 L0 620 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 580 L240 440 L470 552 L700 428 L1000 560 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 688 Q280 640 560 676 T1000 670 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M566 282 L566 206 L674 206 L674 282 Z" stroke-width="6"')}
                ${paintable('path', 'd="M548 210 L620 156 L692 210 Z" stroke-width="6"')}
                ${paintable('path', 'd="M613 156 L613 128 L627 128 L627 156 Z" stroke-width="4"')}
                ${paintable('path', 'd="M615 96 L625 96 L625 112 L641 112 L641 122 L625 122 L625 130 L615 130 L615 122 L599 122 L599 112 L615 112 Z" stroke-width="4"')}
                ${paintable('path', 'd="M598 282 L598 240 Q620 222 642 240 L642 282 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="620" cy="196" r="14" stroke-width="4"')}
                ${paintable('path', 'd="M596 760 Q560 676 640 612 Q716 552 664 486 Q624 436 656 376 Q676 332 646 292 L612 292 Q640 340 612 392 Q576 456 622 512 Q664 562 584 624 Q508 682 520 760 Z" stroke-width="6"')}
                ${detail('path', 'd="M560 700 Q596 684 624 700 M596 620 Q630 606 656 620 M632 540 Q660 526 684 540" stroke-width="4"')}
                ${paintable('path', 'd="M176 676 L186 606 L204 606 L214 676 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="195" cy="566" r="54" stroke-width="6"')}
                ${paintable('path', 'd="M806 690 L816 618 L834 618 L844 690 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="825" cy="578" r="56" stroke-width="6"')}
                ${paintable('path', 'd="M356 716 L364 660 L378 660 L386 716 Z" stroke-width="4"')}
                ${paintable('circle', 'cx="371" cy="628" r="42" stroke-width="5"')}
                ${paintable('path', 'd="M68 730 L91 700 L133 696 L172 720 L156 730 Z" stroke-width="5"')}
                ${paintable('path', 'd="M852 724 L878 690 L924 685 L968 712 L951 724 Z" stroke-width="5"')}
                ${paintable('path', 'd="M286 740 Q272 698 260 682 Q280 706 284 740 Q288 688 294 668 Q302 700 300 740 Q310 702 324 688 Q314 716 310 740 Z" stroke-width="4"')}
                ${paintable('path', 'd="M726 744 Q713 706 703 692 Q721 713 724 744 Q728 697 733 679 Q740 708 739 744 Q748 710 760 697 Q751 722 748 744 Z" stroke-width="4"')}
                ${paintable('path', 'd="M480 746 Q469 712 459 700 Q475 719 478 746 Q482 704 486 688 Q493 714 491 746 Q499 716 510 704 Q502 727 499 746 Z" stroke-width="4"')}
            `)
        },
        barco: {
            name: 'Barco', icon: 'bi bi-sailboat', label: 'Barco — partir também é respirar',
            svg: scene(`
                ${paintable('circle', 'cx="128" cy="108" r="48" stroke-width="6"')}
                ${paintable('path', 'd="M352 96 Q349 62 386 60 Q394 30 424 36 Q454 25 465 58 Q499 64 489 96 Q454 108 420 102 Q382 108 352 96 Z" stroke-width="5"')}
                ${paintable('path', 'd="M637 120 Q634 88 668 86 Q676 58 704 64 Q732 54 742 85 Q774 91 764 120 Q732 131 700 126 Q665 131 637 120 Z" stroke-width="5"')}
                ${paintable('path', 'd="M872 470 L886 300 L934 300 L948 470 Z" stroke-width="6"')}
                ${paintable('path', 'd="M880 404 L940 404 L944 442 L876 442 Z" stroke-width="5"')}
                ${paintable('path', 'd="M884 340 L936 340 L938 372 L882 372 Z" stroke-width="5"')}
                ${paintable('path', 'd="M878 300 L942 300 L926 262 L894 262 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="910" cy="282" r="15" stroke-width="4"')}
                ${paintable('path', 'd="M0 452 Q260 420 540 446 T1000 440 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 620 Q280 584 560 612 T1000 606 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('ellipse', 'cx="240" cy="520" rx="90" ry="15" transform="rotate(0 240 520)" stroke-width="4"')}
                ${paintable('ellipse', 'cx="760" cy="540" rx="100" ry="16" transform="rotate(0 760 540)" stroke-width="4"')}
                ${paintable('path', 'd="M150 540 L700 540 L636 646 Q540 692 420 692 Q286 692 214 640 Z" stroke-width="8"')}
                ${paintable('path', 'd="M196 576 L656 576 L620 622 Q520 656 420 656 Q308 656 232 618 Z" stroke-width="5"')}
                ${paintable('path', 'd="M414 540 L414 170 L434 170 L434 540 Z" stroke-width="6"')}
                ${paintable('path', 'd="M434 190 L434 500 L660 500 Q600 330 434 190 Z" stroke-width="7"')}
                ${paintable('path', 'd="M414 214 L414 500 L224 500 Q280 340 414 214 Z" stroke-width="7"')}
                ${detail('path', 'd="M434 300 Q540 380 600 500 M414 320 Q330 400 282 500" stroke-width="4"')}
                ${paintable('path', 'd="M434 170 Q486 150 528 172 Q486 192 434 196 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="540" cy="452" r="30" stroke-width="6"')}
                ${paintable('path', 'd="M492 436 Q540 404 588 436 L600 452 L480 452 Z" stroke-width="5"')}
                ${paintable('path', 'd="M506 540 L512 482 Q540 464 570 482 L580 540 Z" stroke-width="6"')}
                ${paintable('path', 'd="M566 492 Q624 500 656 540 L632 562 Q600 528 556 518 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="690" cy="596" r="62" stroke-width="5"')}
                ${detail('path', 'd="M640 556 L740 636 M740 556 L640 636 M690 534 L690 658 M628 596 L752 596" stroke-width="3"')}
                ${paintable('path', 'd="M170 692 Q220 662 272 692 Q220 722 170 692 Z M272 692 L312 668 L312 716 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="206" cy="686" r="6" stroke-width="3"')}
                ${paintable('path', 'd="M420 724 Q462 700 504 724 Q462 748 420 724 Z M504 724 L536 706 L536 742 Z" stroke-width="4"')}
                ${paintable('path', 'd="M266 150 Q286 130 300 148 Q314 130 334 150 Q316 154 300 160 Q284 154 266 150 Z" stroke-width="4"')}
                ${paintable('path', 'd="M533 110 Q549 94 560 108 Q571 94 587 110 Q573 113 560 118 Q547 113 533 110 Z" stroke-width="4"')}
                ${paintable('path', 'd="M739 190 Q757 172 770 188 Q783 172 801 190 Q784 194 770 199 Q756 194 739 190 Z" stroke-width="4"')}
                ${detail('path', 'd="M60 500 Q150 482 240 500 M700 690 Q800 670 900 690" stroke-width="4"')}
            `)
        },
        lua: {
            name: 'Lua & Eclipse', icon: 'bi bi-moon-stars', label: 'Lua & Eclipse — luz que permanece',
            svg: scene(`
                ${paintable('path', 'd="M112 120 Q109 86 146 84 Q154 54 184 60 Q214 49 225 82 Q259 88 249 120 Q214 132 180 126 Q142 132 112 120 Z" stroke-width="5"')}
                ${paintable('path', 'd="M767 470 Q764 438 798 436 Q806 408 834 414 Q862 404 872 435 Q904 441 894 470 Q862 481 830 476 Q795 481 767 470 Z" stroke-width="5"')}
                ${paintable('path', 'd="M649 221 L712 240 L649 259 Z" stroke-width="4"')}
                ${paintable('path', 'd="M619 331 L650 390 L591 359 Z" stroke-width="4"')}
                ${paintable('path', 'd="M519 389 L500 452 L481 389 Z" stroke-width="4"')}
                ${paintable('path', 'd="M409 359 L350 390 L381 331 Z" stroke-width="4"')}
                ${paintable('path', 'd="M351 259 L288 240 L351 221 Z" stroke-width="4"')}
                ${paintable('path', 'd="M381 149 L350 90 L409 121 Z" stroke-width="4"')}
                ${paintable('path', 'd="M481 91 L500 28 L519 91 Z" stroke-width="4"')}
                ${paintable('path', 'd="M591 121 L650 90 L619 149 Z" stroke-width="4"')}
                ${paintable('circle', 'cx="500" cy="240" r="148" stroke-width="8"')}
                ${paintable('circle', 'cx="500" cy="240" r="112" stroke-width="6"')}
                ${paintable('path', 'd="M238 150 Q150 210 158 306 Q166 402 252 452 Q164 470 108 398 Q52 322 84 232 Q118 140 238 150 Z" stroke-width="7"')}
                ${paintable('path', 'd="M120 84 L127 103 L146 110 L127 117 L120 136 L113 117 L94 110 L113 103 Z" stroke-width="4"')}
                ${paintable('path', 'd="M330 72 L336 86 L350 92 L336 98 L330 112 L324 98 L310 92 L324 86 Z" stroke-width="4"')}
                ${paintable('path', 'd="M720 86 L727 103 L744 110 L727 117 L720 134 L713 117 L696 110 L713 103 Z" stroke-width="4"')}
                ${paintable('path', 'd="M884 152 L892 172 L912 180 L892 188 L884 208 L876 188 L856 180 L876 172 Z" stroke-width="4"')}
                ${paintable('path', 'd="M796 310 L802 324 L816 330 L802 336 L796 350 L790 336 L776 330 L790 324 Z" stroke-width="4"')}
                ${paintable('path', 'd="M150 502 L155 515 L168 520 L155 525 L150 538 L145 525 L132 520 L145 515 Z" stroke-width="4"')}
                ${paintable('path', 'd="M660 452 L665 465 L678 470 L665 475 L660 488 L655 475 L642 470 L655 465 Z" stroke-width="4"')}
                ${paintable('path', 'd="M0 600 L220 500 L430 578 L650 486 L850 572 L1000 512 L1000 760 L0 760 Z" stroke-width="6"')}
                ${paintable('path', 'd="M0 692 Q280 648 560 682 T1000 676 L1000 760 L0 760 Z" stroke-width="5"')}
                ${paintable('path', 'd="M620 640 Q780 590 980 606 L986 640 Q800 636 640 676 Z" stroke-width="7"')}
                ${paintable('path', 'd="M800 612 Q792 540 822 492 Q852 540 848 612 Z" stroke-width="6"')}
                ${paintable('circle', 'cx="824" cy="478" r="44" stroke-width="6"')}
                ${paintable('path', 'd="M788 448 L800 408 L824 440 Z" stroke-width="5"')}
                ${paintable('path', 'd="M860 448 L848 408 L824 440 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="806" cy="478" r="15" stroke-width="4"')}
                ${paintable('circle', 'cx="842" cy="478" r="15" stroke-width="4"')}
                ${paintable('circle', 'cx="806" cy="478" r="6" stroke-width="3"')}
                ${paintable('circle', 'cx="842" cy="478" r="6" stroke-width="3"')}
                ${paintable('path', 'd="M814 498 L834 498 L824 518 Z" stroke-width="4"')}
                ${paintable('path', 'd="M792 530 Q824 512 856 530 Q848 580 824 596 Q800 580 792 530 Z" stroke-width="5"')}
                ${paintable('path', 'd="M792 522 Q762 556 766 606 Q792 590 800 548 Z" stroke-width="5"')}
                ${paintable('path', 'd="M856 522 Q886 556 882 606 Q856 590 848 548 Z" stroke-width="5"')}
                ${paintable('path', 'd="M128 712 L128 540 Q128 508 156 508 Q184 508 184 540 L184 712 Z" stroke-width="6"')}
                ${paintable('path', 'd="M184 614 L226 614 L226 556 Q226 532 248 532 Q270 532 270 556 L270 648 Q270 674 240 674 L184 674 Z" stroke-width="5"')}
                ${paintable('circle', 'cx="330" cy="560" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="420" cy="620" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="520" cy="560" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="600" cy="640" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="700" cy="560" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="380" cy="680" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="560" cy="700" r="11" stroke-width="4"')}
                ${paintable('circle', 'cx="760" cy="690" r="11" stroke-width="4"')}
                ${paintable('path', 'd="M320 742 Q306 700 294 684 Q314 708 318 742 Q322 690 328 670 Q336 702 334 742 Q344 704 358 690 Q348 718 344 742 Z" stroke-width="4"')}
                ${paintable('path', 'd="M640 746 Q627 708 617 694 Q635 715 638 746 Q642 699 647 681 Q654 710 653 746 Q662 712 674 699 Q665 724 662 746 Z" stroke-width="4"')}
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
