import type { JSX } from 'react';

import type { _SvgMapProps, _typeSvg } from '../../models/components/svg';

export const typeSvgMap: Record<
    _typeSvg,
    (props: _SvgMapProps & { className?: string }) => JSX.Element
> = {
    add: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path
                fillRule="evenodd"
                d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
            />
        </svg>
    ),
    Analito: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M7.5,16.88H34a5.57,5.57,0,0,0,11,0h8.66a.75.75,0,1,0,0-1.5H45a5.57,5.57,0,0,0-11,0H7.5a.75.75,0,0,0,0,1.5Zm32-4.82a4.08,4.08,0,1,1-4.07,4.07A4.07,4.07,0,0,1,39.51,12.06Z"
                fill="none"
            />
            <path
                d="M7.5,31.34h3.82a5.57,5.57,0,0,0,11,0H53.69a.75.75,0,0,0,0-1.5H22.36a5.57,5.57,0,0,0-11,0H7.5a.75.75,0,0,0,0,1.5Zm9.34-4.82a4.08,4.08,0,1,1-4.08,4.07A4.08,4.08,0,0,1,16.84,26.52Z"
                fill="none"
            />
            <path
                d="M7.5,45.8H27a5.57,5.57,0,0,0,11,0H53.69a.75.75,0,0,0,0-1.5H38a5.57,5.57,0,0,0-11,0H7.5a.75.75,0,0,0,0,1.5Zm25-4.82a4.08,4.08,0,1,1-4.07,4.07A4.07,4.07,0,0,1,32.48,41Z"
                fill="none"
            />
        </svg>
    ),
    anticoagulante: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 61.19 61.19">
            <path
                fill="none"
                d="M44.62,37a16.88,16.88,0,0,1-4.88,13.38h0a16.88,16.88,0,0,1-23.87,0h0a16.87,16.87,0,0,1-2.62-20.49l14-23.76a.67.67,0,0,1,1.16,0L34.14,16"
            />
            <path fill="none" d="M50.11,26.13c1.14,3.22-4.25,8.06-12,10.79s-15,2.34-16.14-.89" />
            <ellipse
                fill="none"
                cx="33.97"
                cy="25.24"
                rx="14.93"
                ry="6.19"
                transform="translate(-6.45 12.7) rotate(-19.37)"
            />
            <line x1="21.94" y1="36.03" x2="19.88" y2="30.19" />
            <line x1="50.11" y1="26.13" x2="48.06" y2="20.28" />
        </svg>
    ),
    archive: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M0 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1v7.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 12.5V5a1 1 0 0 1-1-1zm2 3v7.5A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5V5zm13-3H1v2h14zM5 7.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5" />
        </svg>
    ),
    arrow_90deg_right: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path
                fillRule="evenodd"
                d="M14.854 4.854a.5.5 0 0 0 0-.708l-4-4a.5.5 0 0 0-.708.708L13.293 4H3.5A2.5 2.5 0 0 0 1 6.5v8a.5.5 0 0 0 1 0v-8A1.5 1.5 0 0 1 3.5 5h9.793l-3.147 3.146a.5.5 0 0 0 .708.708z"
            />
        </svg>
    ),
    arrow_left_circle: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path
                fillRule="evenodd"
                d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z"
            />
        </svg>
    ),
    ban: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path d="M15 8a6.97 6.97 0 0 0-1.71-4.584l-9.874 9.875A7 7 0 0 0 15 8M2.71 12.584l9.874-9.875a7 7 0 0 0-9.874 9.874ZM16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0" />
        </svg>
    ),
    bell: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M10.268 21a2 2 0 0 0 3.464 0" />
            <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
        </svg>
    ),
    blood_transfusion: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            role="img"
            aria-label="Transfusión">
            <path opacity="0.8" d="M12 18v2a2 2 0 002 2h6" />
            <path opacity="0.8" d="M6 11c.72.5 1.44 1 3 1 3 0 3-2 6-2 1.56 0 2.28.5 3 1" />
            <path
                opacity="0.8"
                d="M9.293 3c.453 0 .887-.18 1.207-.5s.754-.5 1.207-.5h.586c.453 0 .887.18 1.207.5s.754.5 1.207.5H16a2 2 0 012 2v11a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2z"
            />
        </svg>
    ),
    blood_transfusion_view: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            role="img"
            aria-label="Visuaizar transfusión">
            <path
                opacity=".8"
                d="M9.3 3c.45 0 .88-.18 1.2-.5s.75-.5 1.2-.5h.6c.45 0 .88.18 1.2.5s.75.5 1.2.5H16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
            />
            <path opacity=".8" d="M6 8c.75.5 1.5 1 3 1 3 0 3-2 6-2 1.5 0 2.25.5 3 1" />
            <path opacity=".8" d="M12 18v2a2 2 0 0 0 2 2h6" />
            <path strokeWidth="2" d="m8 12 3 3 5-5" />
        </svg>
    ),
    box_arrow_left: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path
                fillRule="evenodd"
                d="M6 12.5a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-8a.5.5 0 0 0-.5.5v2a.5.5 0 0 1-1 0v-2A1.5 1.5 0 0 1 6.5 2h8A1.5 1.5 0 0 1 16 3.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 5 12.5v-2a.5.5 0 0 1 1 0z"
            />
            <path
                fillRule="evenodd"
                d="M.146 8.354a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L1.707 7.5H10.5a.5.5 0 0 1 0 1H1.707l2.147 2.146a.5.5 0 0 1-.708.708z"
            />
        </svg>
    ),
    calendar: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M8 2v3" />
            <path d="M16 2v3" />
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18" />
        </svg>
    ),
    calendar_check_2: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M 19 3 L 5 3" />
            <path d="M 21 13 L 21 5" />
            <path d="M 21 5 A2 2 0 0 0 19 3" />
            <path d="M 3 19 A2 2 0 0 0 5 21" />
            <path d="M 3 5 L 3 19" />
            <path d="M 5 3 A2 2 0 0 0 3 5" />
            <path d="m16 19 2 2 4-4" />
            <path d="M16 2v3" />
            <path d="M3 9h18" />
            <path d="M5 21 L12.5 21" />
            <path d="M8 2v3" />
        </svg>
    ),
    calendar_clock: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <g transform="scale(0.666667)">
                <path d="M16 14v2.2l1.6 1" />
                <path d="M16 2v3" />
                <path d="M21 7.338V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h2.338" />
                <path d="M3 9h5.859" />
                <path d="M8 2v3" />
                <circle cx="16" cy="16" r="6" />
            </g>
        </svg>
    ),
    calendar_days: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
            <path d="M8 14h.01" />
            <path d="M12 14h.01" />
            <path d="M16 14h.01" />
            <path d="M8 18h.01" />
            <path d="M12 18h.01" />
            <path d="M16 18h.01" />
        </svg>
    ),
    calendar_x: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
            <path d="m14 14-4 4" />
            <path d="m10 14 4 4" />
        </svg>
    ),
    camera: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            className={props.className}
            viewBox="0 0 16 16">
            <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4z" />
            <path d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5m0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0" />
        </svg>
    ),
    caret_right_fill: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            className={props.className}
            viewBox="0 0 16 16">
            <path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z" />
        </svg>
    ),
    chat: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            className={props.className}
            viewBox="0 0 16 16">
            <path d="M2.678 11.894a1 1 0 0 1 .287.801 11 11 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8 8 0 0 0 8 14c3.996 0 7-2.807 7-6s-3.004-6-7-6-7 2.808-7 6c0 1.468.617 2.83 1.678 3.894m-.493 3.905a22 22 0 0 1-.713.129c-.2.032-.352-.176-.273-.362a10 10 0 0 0 .244-.637l.003-.01c.248-.72.45-1.548.524-2.319C.743 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105" />
        </svg>
    ),
    chat_dots: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            className={props.className}
            viewBox="0 0 16 16">
            <path d="M5 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
            <path d="m2.165 15.803.02-.004c1.83-.363 2.948-.842 3.468-1.105A9 9 0 0 0 8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6a10.4 10.4 0 0 1-.524 2.318l-.003.011a11 11 0 0 1-.244.637c-.079.186.074.394.273.362a22 22 0 0 0 .693-.125m.8-3.108a1 1 0 0 0-.287-.801C1.618 10.83 1 9.468 1 8c0-3.192 3.004-6 7-6s7 2.808 7 6-3.004 6-7 6a8 8 0 0 1-2.088-.272 1 1 0 0 0-.711.074c-.387.196-1.24.57-2.634.893a11 11 0 0 0 .398-2" />
        </svg>
    ),
    check: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M20 6 9 17l-5-5" />
        </svg>
    ),
    check2_all: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path d="M12.354 4.354a.5.5 0 0 0-.708-.708L5 10.293 1.854 7.146a.5.5 0 1 0-.708.708l3.5 3.5a.5.5 0 0 0 .708 0zm-4.208 7-.896-.897.707-.707.543.543 6.646-6.647a.5.5 0 0 1 .708.708l-7 7a.5.5 0 0 1-.708 0" />
            <path d="m5.354 7.146.896.897-.707.707-.897-.896a.5.5 0 1 1 .708-.708" />
        </svg>
    ),
    chevron_down: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path
                fillRule="evenodd"
                d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
            />
        </svg>
    ),
    chevron_up: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path
                fillRule="evenodd"
                d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z"
            />
        </svg>
    ),
    chevrons_left_right_ellipsis: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M12 12h.01" />
            <path d="M16 12h.01" />
            <path d="m17 7 5 5-5 5" />
            <path d="m7 7-5 5 5 5" />
            <path d="M8 12h.01" />
        </svg>
    ),
    circle_0: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M8 4.951c-1.008 0-1.629 1.09-1.629 2.895v.31c0 1.81.627 2.895 1.629 2.895s1.623-1.09 1.623-2.895v-.31c0-1.8-.621-2.895-1.623-2.895" />
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-8.012 4.158c1.858 0 2.96-1.582 2.96-3.99V7.84c0-2.426-1.079-3.996-2.936-3.996-1.864 0-2.965 1.588-2.965 3.996v.328c0 2.42 1.09 3.99 2.941 3.99" />
        </svg>
    ),
    circle_0_fill: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M7.988 12.158c-1.851 0-2.941-1.57-2.941-3.99V7.84c0-2.408 1.101-3.996 2.965-3.996 1.857 0 2.935 1.57 2.935 3.996v.328c0 2.408-1.101 3.99-2.959 3.99M8 4.951c-1.008 0-1.629 1.09-1.629 2.895v.31c0 1.81.627 2.895 1.629 2.895s1.623-1.09 1.623-2.895v-.31c0-1.8-.621-2.895-1.623-2.895" />
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8" />
        </svg>
    ),
    circle_check: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <circle cx="12" cy="12" r="10" />
            <path d="m16 9-5.5 5.5L8 12" />
        </svg>
    ),
    circle_question_mark: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
        </svg>
    ),
    circle_x: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6" />
            <path d="m9 9 6 6" />
        </svg>
    ),
    clipboard_check: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <path d="m9 14 2 2 4-4" />
        </svg>
    ),
    clipboard_list: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <path d="M12 11h4" />
            <path d="M12 16h4" />
            <path d="M8 11h.01" />
            <path d="M8 16h.01" />
        </svg>
    ),
    clipboard_plus: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <path d="M9 14h6" />
            <path d="M12 17v-6" />
        </svg>
    ),
    component: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path
                d="M43,5.37H18.18c-3.47,0-4.6,2-4.6,4.42V37.35c0,2.43,1.13,4.41,4.6,4.41h2.89c.5,0,.91.29.91.64v.85c0,.42-.48.76-1.08.76H18.76c-.93,0-1.68.52-1.68,1.17v.75c0,.65.75,1.17,1.68,1.17H42.43c.92,0,1.67-.52,1.67-1.17v-.75c0-.65-.75-1.17-1.67-1.17H40.28c-.59,0-1.08-.34-1.08-.76V42.4c0-.35.41-.64.92-.64H43c3.48,0,4.61-2,4.61-4.41V9.79C47.61,7.35,46.48,5.37,43,5.37Z"
                fill="none"
            />
            <rect x="18.27" y="9.67" width="24.65" height="27.96" rx="2.49" fill="none" />
            <path
                d="M35.81,18.12h-3.2a.44.44,0,0,1-.43-.44v-3.2a.44.44,0,0,0-.44-.43h-2.3a.43.43,0,0,0-.43.43v3.2a.44.44,0,0,1-.43.44H25.37a.43.43,0,0,0-.43.43v2.3a.43.43,0,0,0,.43.43h3.21a.44.44,0,0,1,.43.44v3.2a.43.43,0,0,0,.43.43h2.3a.44.44,0,0,0,.44-.43v-3.2a.44.44,0,0,1,.43-.44h3.2a.44.44,0,0,0,.44-.43v-2.3A.44.44,0,0,0,35.81,18.12Z"
                fill="none"
            />
            <path
                d="M23.84,47.1h3.47v7.16a1.55,1.55,0,0,1-1.55,1.55h-.37a1.55,1.55,0,0,1-1.55-1.55V47.1Z"
                fill="none"
            />
            <path
                d="M33.88,47.1h3.47v7.16a1.55,1.55,0,0,1-1.55,1.55h-.37a1.55,1.55,0,0,1-1.55-1.55V47.1Z"
                fill="none"
            />
        </svg>
    ),
    conector: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M32.07,27.21v7.06a1.4,1.4,0,0,0,1.4,1.4h3.05a4.85,4.85,0,0,0,3.35-1.34l.18-.17a4.85,4.85,0,0,0,.09-6.92h0a4.83,4.83,0,0,0-3.43-1.43H33.47A1.4,1.4,0,0,0,32.07,27.21Z"
                fill="none"
            />
            <path
                d="M24.1,27.46V34a1.05,1.05,0,0,1-1.49.95l-2.36-1.1a3.46,3.46,0,0,1,0-6.27l2.36-1.1A1,1,0,0,1,24.1,27.46Z"
                fill="none"
            />
            <line x1="24.1" y1="32.88" x2="28.67" y2="32.88" fill="none" />
            <line x1="24.1" y1="28.6" x2="28.67" y2="28.6" fill="none" />
            <path
                d="M48.88,41.4H8.52a3.87,3.87,0,0,1-3.87-3.86V33.2a3.87,3.87,0,0,1,3.87-3.86h9.8v2.8H8.52A1.06,1.06,0,0,0,7.46,33.2v4.34A1.06,1.06,0,0,0,8.52,38.6H48.88Z"
                fill="none"
            />
            <path
                d="M52.47,32.14H41.4v-2.8H52.47a1.27,1.27,0,0,0,1.26-1.26v-4.5a1.27,1.27,0,0,0-1.26-1.26H15.4v-2.8H52.47a4.06,4.06,0,0,1,4.06,4.06v4.5A4.06,4.06,0,0,1,52.47,32.14Z"
                fill="none"
            />
        </svg>
    ),
    control_mascara: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M42.07,20.85V9.51C42.07,7,40.93,5,37.4,5H12.26C8.74,5,7.59,7,7.59,9.51V37.44c0,2.47,1.15,4.47,4.67,4.47h2.92c.51,0,.93.29.93.65v.86c0,.42-.49.77-1.1.77H12.84c-.93,0-1.69.53-1.69,1.18v.76c0,.66.76,1.19,1.69,1.19h24c.94,0,1.7-.53,1.7-1.19v-.76c0-.65-.76-1.18-1.7-1.18H34.65c-.6,0-1.09-.35-1.09-.77v-.86c0-.36.41-.65.92-.65H37.4A5.07,5.07,0,0,0,40.64,41"
                fill="none"
            />
            <path
                d="M24.83,37.73H14.48a2.13,2.13,0,0,1-2.13-2.13V11.53A2.13,2.13,0,0,1,14.48,9.4H35.19a2.13,2.13,0,0,1,2.13,2.13v6.78"
                fill="none"
            />
            <path
                d="M30.12,18H26.88a.43.43,0,0,1-.44-.44V14.27a.44.44,0,0,0-.44-.44H23.67a.44.44,0,0,0-.44.44v3.24a.44.44,0,0,1-.44.44H19.54a.44.44,0,0,0-.44.44v2.33a.44.44,0,0,0,.44.44h3.25a.44.44,0,0,1,.44.44v3.25a.44.44,0,0,0,.44.43H26a.44.44,0,0,0,.44-.43V21.6a.44.44,0,0,1,.44-.44h3.24a.44.44,0,0,0,.44-.44V18.39A.44.44,0,0,0,30.12,18Z"
                fill="none"
            />
            <path
                d="M18,47.32H21.5v7.28A1.55,1.55,0,0,1,20,56.14h-.42A1.55,1.55,0,0,1,18,54.6Z"
                fill="none"
            />
            <path
                d="M28.16,47.32h3.51v7.28a1.55,1.55,0,0,1-1.55,1.55h-.42a1.55,1.55,0,0,1-1.55-1.55Z"
                fill="none"
            />
            <circle cx="34.31" cy="30.33" r="9.48" fill="none" />
            <path
                d="M53.08,49.1a1.38,1.38,0,0,1-1.94,0L40,38c-.53-.54,1.41-2.48,2-1.94L53.08,47.15A1.38,1.38,0,0,1,53.08,49.1Z"
                fill="none"
            />
        </svg>
    ),
    convenio: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M36.23,15.88,29.62,13,13.35,17.57a1.91,1.91,0,0,1-1.06,0l-.9-.27a1.91,1.91,0,0,1-1.32-2.14l.09-.5a1.88,1.88,0,0,1,1.19-1.45L30.6,5.78l14,3.31,6.24-.92V19.92h-3.3l-14.27.79A1.93,1.93,0,0,1,32,20.33l-.17-.12a1.89,1.89,0,0,1-.57-2.33h0a1.88,1.88,0,0,1,1.24-1Z"
                fill="none"
            />
            <line x1="36.23" y1="15.88" x2="40.79" y2="14.81" fill="none" />
            <rect x="50.82" y="6.43" width="5.14" height="15.24" rx="2.37" fill="none" />
            <path
                d="M24.9,45.3l6.61,2.85,16.26-4.53a1.82,1.82,0,0,1,1.06,0l.9.27A1.9,1.9,0,0,1,51.05,46l-.08.5A1.94,1.94,0,0,1,49.78,48L30.52,55.4l-14-3.3L10.3,53V41.26h3.31l14.27-.78a1.9,1.9,0,0,1,1.24.37l.17.13a1.91,1.91,0,0,1,.58,2.33h0a1.89,1.89,0,0,1-1.24,1Z"
                fill="none"
            />
            <line x1="24.9" y1="45.3" x2="20.34" y2="46.37" fill="none" />
            <rect
                x="5.16"
                y="39.52"
                width="5.14"
                height="15.24"
                rx="2.08"
                transform="translate(15.46 94.28) rotate(180)"
                fill="none"
            />
            <line x1="13.89" y1="17.42" x2="13.89" y2="41.26" fill="none" />
            <line x1="47.52" y1="20.34" x2="47.52" y2="43.62" fill="none" />
            <line x1="28.73" y1="25.15" x2="43.6" y2="25.15" fill="none" />
            <line x1="28.73" y1="27.66" x2="43.6" y2="27.66" fill="none" />
            <line x1="31.26" y1="39.52" x2="43.6" y2="39.52" fill="none" />
            <line x1="32.58" y1="42.14" x2="43.6" y2="42.14" fill="none" />
            <line x1="17.59" y1="30.17" x2="43.6" y2="30.17" fill="none" />
            <line x1="17.59" y1="33.48" x2="43.6" y2="33.48" fill="none" />
            <line x1="17.59" y1="36.9" x2="43.6" y2="36.9" fill="none" />
            <path d="M20.34,22.15l1.37,2a.71.71,0,0,0,1.08.1l4.73-4.74" fill="none" />
            <rect x="18.69" y="19.87" width="6.84" height="6.84" rx="2.57" fill="none" />
        </svg>
    ),
    dedo: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M30.27,13.63A17,17,0,0,1,47.48,30.05c0,.65,0,1.35-.84,1.36s-.82-.64-.84-1.26a15.32,15.32,0,0,0-23.34-12.6l-.47.28a.79.79,0,0,1-1.22-.2c-.31-.49-.11-.89.35-1.19a16.61,16.61,0,0,1,6.38-2.57A12.3,12.3,0,0,1,30.27,13.63Z"
                fill="none"
            />
            <path
                d="M37.79,32A23.08,23.08,0,0,1,31.13,47c-.42.44-.89.86-1.46.29s-.14-1,.27-1.47a21,21,0,0,0,6.13-15.6,5.4,5.4,0,0,0-3.76-4.94,5.48,5.48,0,0,0-6,1.5,4.58,4.58,0,0,0-.48.59.8.8,0,0,1-1.21.27c-.52-.36-.44-.86-.09-1.32a6.93,6.93,0,0,1,4.77-2.91C34.24,22.78,37.91,26.22,37.79,32Z"
                fill="none"
            />
            <path
                d="M29.46,20.1c3.74,0,6.1.91,8.13,2.72.45.4.91.86.35,1.46s-1,.18-1.49-.22c-2.88-2.45-6.12-3.09-9.58-1.51a8.48,8.48,0,0,0-5.21,8.17,7.27,7.27,0,0,1-5.4,6.92c-.63.18-1.21.21-1.41-.52s.36-.91.91-1.09A5.51,5.51,0,0,0,20,30.43C20.06,24.66,24.69,20.11,29.46,20.1Z"
                fill="none"
            />
            <path
                d="M30.49,28.21c-1.41,0-2.33,1-2.39,2.63a13.53,13.53,0,0,1-6.32,11.34,13.8,13.8,0,0,1-1.41.79c-.57.3-1.21.56-1.57-.21s.27-1,.8-1.27a12.19,12.19,0,0,0,6.87-11,4,4,0,0,1,3.77-4,4.06,4.06,0,0,1,4.24,3.26c.12.64.28,1.42-.62,1.59s-.91-.56-1-1.19A2.33,2.33,0,0,0,30.49,28.21Z"
                fill="none"
            />
            <path
                d="M14.61,34.67c-.54,0-1-.17-1-.72s.29-.88.89-1c1.67-.28,2.25-1,2.29-2.71A13.79,13.79,0,0,1,27.32,17.2c.59-.14,1.15-.17,1.33.51s-.34,1-1,1.14a11.91,11.91,0,0,0-9.25,11.72A4.11,4.11,0,0,1,14.61,34.67Z"
                fill="none"
            />
            <path
                d="M41,31.64a26.31,26.31,0,0,1-4.95,14.45c-.35.5-.73,1.14-1.46.63s-.33-1,0-1.5a24.44,24.44,0,0,0,4.52-11.58,12.53,12.53,0,0,0-.46-6.31c-.21-.52-.19-1,.42-1.27s.94.15,1.15.68A12.42,12.42,0,0,1,41,31.64Z"
                fill="none"
            />
            <path
                d="M44.25,30.09c0,.62,0,1.26-.77,1.32s-.89-.63-.92-1.28a12,12,0,0,0-9.18-11.27c-.59-.15-1.22-.29-1.05-1.07s.83-.71,1.47-.55A13.77,13.77,0,0,1,44.25,30.09Z"
                fill="none"
            />
            <path
                d="M24.88,30.36c-.15,4.73-2.27,8.16-6.7,10a3.09,3.09,0,0,1-.51.18c-.49.13-1,.14-1.15-.45s.08-.92.67-1.13A8.84,8.84,0,0,0,22,35.13a8.71,8.71,0,0,0,1.25-4.53,6.85,6.85,0,0,1,.07-1.19c.07-.54.34-1,1-.93s.81.53.72,1.12C24.93,29.85,24.91,30.1,24.88,30.36Z"
                fill="none"
            />
            <path
                d="M34,35.28a19.3,19.3,0,0,1-1.21,3.58,20.05,20.05,0,0,1-5.92,7.61c-.48.38-1,.74-1.5.13s0-1,.43-1.42a18.49,18.49,0,0,0,6.48-9.86c.16-.58.38-1,1.07-.91A.75.75,0,0,1,34,35.28Z"
                fill="none"
            />
            <path
                d="M44.08,34.05a29.26,29.26,0,0,1-2.72,9.42.76.76,0,0,1-1.15.43.82.82,0,0,1-.31-1.2A28.05,28.05,0,0,0,42.39,34c.06-.52.3-.92.89-.89A.79.79,0,0,1,44.08,34.05Z"
                fill="none"
            />
            <path
                d="M13.51,30a17,17,0,0,1,2.5-8.3c.35-.56.7-1.28,1.48-.84s.32,1.09,0,1.66a14.93,14.93,0,0,0-2.27,7.58c0,.66-.07,1.34-.91,1.3S13.46,30.65,13.51,30Z"
                fill="none"
            />
            <path
                d="M31.32,31.4a16.68,16.68,0,0,1-1.15,5.44c-.22.56-.51,1.15-1.25.82s-.52-.9-.29-1.48A15.28,15.28,0,0,0,29.69,31c0-.62.07-1.26.84-1.24s.84.65.8,1.27A2.34,2.34,0,0,0,31.32,31.4Z"
                fill="none"
            />
            <path
                d="M22.46,45.39a.74.74,0,0,1-.77-.53.78.78,0,0,1,.3-1A17.38,17.38,0,0,0,26.54,40a.72.72,0,0,1,1.07-.09.7.7,0,0,1,.22,1,15.13,15.13,0,0,1-5.09,4.45A.7.7,0,0,1,22.46,45.39Z"
                fill="none"
            />

            <path d="M22.63,9.24H13.56a4.42,4.42,0,0,0-4.42,4.42v9.07" fill="none" />
            <path d="M9.14,38.45v9.07a4.42,4.42,0,0,0,4.42,4.42h9.07" fill="none" />
            <path d="M38.35,51.94h9.07a4.42,4.42,0,0,0,4.42-4.42V38.45" fill="none" />
            <path d="M51.84,22.73V13.66a4.42,4.42,0,0,0-4.42-4.42H38.35" fill="none" />
        </svg>
    ),
    delegaciones: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M29.93,17.69h1.32A6.31,6.31,0,0,1,37.57,24v0a2.26,2.26,0,0,1-2.26,2.26H25.88A2.26,2.26,0,0,1,23.63,24v0a6.31,6.31,0,0,1,6.31-6.31Z"
                fill="none"
            />
            <circle cx="30.6" cy="12.38" r="3.86" fill="none" />
            <path
                d="M10,43.89h1.32a6.31,6.31,0,0,1,6.31,6.31v0a2.26,2.26,0,0,1-2.26,2.26H5.93A2.26,2.26,0,0,1,3.67,50.2v0A6.31,6.31,0,0,1,10,43.89Z"
                fill="none"
            />
            <circle cx="10.64" cy="38.59" r="3.86" fill="none" />
            <path
                d="M29.93,43.89h1.32a6.31,6.31,0,0,1,6.31,6.31v0a2.26,2.26,0,0,1-2.26,2.26H25.88a2.26,2.26,0,0,1-2.26-2.26v0a6.31,6.31,0,0,1,6.31-6.31Z"
                fill="none"
            />
            <circle cx="30.6" cy="38.59" r="3.86" fill="none" />
            <path
                d="M49.89,43.89h1.32a6.31,6.31,0,0,1,6.31,6.31v0a2.26,2.26,0,0,1-2.26,2.26H45.84a2.26,2.26,0,0,1-2.26-2.26v0A6.31,6.31,0,0,1,49.89,43.89Z"
                fill="none"
            />
            <circle cx="50.55" cy="38.59" r="3.86" fill="none" />
            <line x1="30.6" y1="31.74" x2="30.6" y2="28.15" fill="none" />
            <polyline points="32.62 29.94 30.6 31.96 28.57 29.94" fill="none" />
            <path d="M50.55,31.74V22.28A4.6,4.6,0,0,0,46,17.69H37.57" fill="none" />
            <polyline points="52.57 29.94 50.55 31.96 48.52 29.94" fill="none" />
            <path d="M10.64,31.74V22.28a4.6,4.6,0,0,1,4.6-4.59h7.41" fill="none" />
            <polyline points="12.67 29.94 10.64 31.96 8.62 29.94" fill="none" />
        </svg>
    ),
    devoluciones: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M37.89,26.21H28.33a1.55,1.55,0,0,0-1.78,1.7V38.53a1.55,1.55,0,0,0,1.78,1.7h1.11c.19,0,.35.11.35.25v.33c0,.16-.19.29-.42.29h-.82c-.36,0-.65.2-.65.45v.29c0,.25.29.45.65.45h9.12c.35,0,.64-.2.64-.45v-.29c0-.25-.29-.45-.64-.45h-.83c-.23,0-.41-.13-.41-.29v-.33c0-.14.15-.25.35-.25h1.11a1.54,1.54,0,0,0,1.77-1.7V27.91A1.54,1.54,0,0,0,37.89,26.21Z"
                fill="none"
            />
            <rect x="28.36" y="27.87" width="9.5" height="10.78" rx="1.89" fill="none" />
            <path
                d="M35.12,31.12H33.88a.16.16,0,0,1-.16-.17V29.72a.18.18,0,0,0-.17-.17h-.89a.17.17,0,0,0-.16.17V31a.17.17,0,0,1-.17.17H31.1a.17.17,0,0,0-.17.17v.88a.16.16,0,0,0,.17.17h1.23a.18.18,0,0,1,.17.17v1.23a.17.17,0,0,0,.16.17h.89a.18.18,0,0,0,.17-.17V32.51a.17.17,0,0,1,.16-.17h1.24a.17.17,0,0,0,.17-.17v-.88A.18.18,0,0,0,35.12,31.12Z"
                fill="none"
            />
            <path
                d="M30.5,42.29h1.34a0,0,0,0,1,0,0V45a.67.67,0,0,1-.67.67h0A.67.67,0,0,1,30.5,45V42.29a0,0,0,0,1,0,0Z"
                fill="none"
            />
            <path
                d="M34.37,42.29h1.34a0,0,0,0,1,0,0V45a.67.67,0,0,1-.67.67h0a.67.67,0,0,1-.67-.67V42.29A0,0,0,0,1,34.37,42.29Z"
                fill="none"
            />
            <path
                d="M57.87,32.83A25.19,25.19,0,0,0,7.66,35.24a.54.54,0,0,1-.54.53H3.58a.45.45,0,0,0-.32.78l9.27,9.27a.85.85,0,0,0,1.2,0L23,36.55a.46.46,0,0,0-.33-.78h-4.1a.54.54,0,0,1-.55-.55A14.84,14.84,0,0,1,33.79,21c7,.44,13.42,6.83,13.86,13.86A14.85,14.85,0,0,1,26,49"
                fill="none"
            />
            <path d="M58.06,35.52a24,24,0,0,1-.13,2.56" fill="none" />
            <path d="M57.61,40.29a11.14,11.14,0,0,1-.31,1.44" fill="none" />
        </svg>
    ),
    diagnostico: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round">
            <circle cx="36.86" cy="38.32" r="6.87" fill="none" />
            <path
                d="M50.47,51.93a1,1,0,0,1-1.41,0l-8-8c-.39-.39,1-1.8,1.41-1.41l8,8A1,1,0,0,1,50.47,51.93Z"
                fill="none"
            />
            <path
                d="M44,49.28v4.08a2.28,2.28,0,0,1-2.28,2.28H12.48a2.28,2.28,0,0,1-2.28-2.28v-41a2.28,2.28,0,0,1,2.28-2.28h6.6"
                fill="none"
            />
            <path d="M35.08,10.07h6.61A2.28,2.28,0,0,1,44,12.35V32.49" fill="none" />
            <path
                d="M40.38,47V50.8a1,1,0,0,1-1,1H14.8a1,1,0,0,1-1-1V16.94a1,1,0,0,1,1-1H39.37a1,1,0,0,1,1,1V29.7"
                fill="none"
            />
            <path
                d="M31.11,22.41H28.64a.34.34,0,0,1-.34-.33V19.61a.34.34,0,0,0-.33-.34H26.2a.34.34,0,0,0-.34.34v2.47a.33.33,0,0,1-.33.33H23.06a.34.34,0,0,0-.34.34v1.77a.34.34,0,0,0,.34.34h2.47a.33.33,0,0,1,.33.33v2.47a.34.34,0,0,0,.34.34H28a.34.34,0,0,0,.33-.34V25.19a.34.34,0,0,1,.34-.33h2.47a.34.34,0,0,0,.33-.34V22.75A.34.34,0,0,0,31.11,22.41Z"
                fill="none"
            />
            <path
                d="M34.35,8.74H30.77a.54.54,0,0,1-.53-.45,3.19,3.19,0,0,0-6.32,0,.52.52,0,0,1-.53.45H19.82a.74.74,0,0,0-.74.73v6.46h16V9.47A.73.73,0,0,0,34.35,8.74Z"
                fill="none"
            />
            <circle cx="27.08" cy="8.12" r="0.61" fill="none" />
            <rect x="16.64" y="32.85" width="3.56" height="3.56" fill="none" />
            <rect x="16.64" y="39.03" width="3.56" height="3.56" fill="none" />
            <rect x="16.64" y="45.21" width="3.56" height="3.56" fill="none" />
            <line x1="22.17" y1="34.62" x2="28.23" y2="34.62" fill="none" />
            <line x1="22.17" y1="40.8" x2="27.7" y2="40.8" fill="none" />
            <line x1="22.17" y1="47.16" x2="36.11" y2="47.16" fill="none" />
        </svg>
    ),
    documentos: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path d="M8 18v-1" />
            <path d="M12 18v-6" />
            <path d="M16 18v-3" />
        </svg>
    ),
    donador: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 11 11">
            <path
                d="M8.405 4.644h.001L5.5 1L2.593 4.644h.002A3.37 3.37 0 0 0 2 6.56a3.464 3.464 0 0 0 3.5 3.43A3.464 3.464 0 0 0 9 6.558a3.37 3.37 0 0 0-.595-1.915zM8 7H6v2H5V7H3V6h2V4h1v2h2v1z"
                fill="evenodd"
            />
        </svg>
    ),
    ellipsis: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
        </svg>
    ),
    encuesta: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M45.77,8.51H39.64a1.51,1.51,0,0,0-1.5-1.38H34.59a4.07,4.07,0,0,0-8,0H23.05a1.51,1.51,0,0,0-1.51,1.38H15.42a3.12,3.12,0,0,0-3.12,3.12V54.25a3.12,3.12,0,0,0,3.12,3.12H45.77a3.12,3.12,0,0,0,3.12-3.12V11.63A3.12,3.12,0,0,0,45.77,8.51Zm-22.72.12h3.71a1.31,1.31,0,0,0,1.29-1.11,2.56,2.56,0,0,1,5.08,0,1.31,1.31,0,0,0,1.3,1.11h3.71v6H23Zm16.6,7.48h3.71a.3.3,0,0,1,.3.29V51.6a.3.3,0,0,1-.3.29H17.82a.29.29,0,0,1-.29-.29V16.4a.29.29,0,0,1,.29-.29H39.65Zm7.74,38.14a1.62,1.62,0,0,1-1.62,1.62H15.42a1.61,1.61,0,0,1-1.62-1.62V11.63A1.62,1.62,0,0,1,15.42,10h6.11v4.6H17.82A1.79,1.79,0,0,0,16,16.4V51.6a1.79,1.79,0,0,0,1.79,1.79H43.36a1.8,1.8,0,0,0,1.8-1.79V16.4a1.8,1.8,0,0,0-1.8-1.79H39.65V10h6.12a1.63,1.63,0,0,1,1.62,1.62Z"
                fill="none"
            />
            <path d="M30.59,6.6a.64.64,0,0,0,0,1.28.64.64,0,1,0,0-1.28Z" fill="none" />
            <path d="M19,37.38h5.19v-5.2H19Zm1.5-3.7h2.19v2.2H20.49Z" fill="none" />
            <path d="M19,43.8h5.19V38.61H19Zm1.5-3.69h2.19V42.3H20.49Z" fill="none" />
            <path d="M19,50.23h5.19V45H19Zm1.5-3.7h2.19v2.2H20.49Z" fill="none" />
            <path d="M25.49,35.53H40A.75.75,0,0,0,40,34H25.49a.75.75,0,1,0,0,1.5Z" fill="none" />
            <path d="M19,31.23h5.19V26H19Zm1.5-3.7h2.19v2.2H20.49Z" fill="none" />
            <path d="M25.49,29.38H40a.75.75,0,0,0,0-1.5H25.49a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M19,25.18h5.19V20H19Zm1.5-3.69h2.19v2.19H20.49Z" fill="none" />
            <path d="M25.49,23.33H40a.75.75,0,0,0,0-1.5H25.49a.75.75,0,1,0,0,1.5Z" fill="none" />
            <path d="M25.49,42H40a.75.75,0,0,0,0-1.5H25.49a.75.75,0,1,0,0,1.5Z" fill="none" />
            <path d="M25.49,48.56H40a.75.75,0,0,0,0-1.5H25.49a.75.75,0,1,0,0,1.5Z" fill="none" />
        </svg>
    ),
    equipo_analito: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M44,52.25H17.16A5.14,5.14,0,0,1,12,47.11V13.87H10.9A1.58,1.58,0,0,1,9.32,12.3V10.51A1.58,1.58,0,0,1,10.9,8.93H50.29a1.58,1.58,0,0,1,1.57,1.58V12.3a1.58,1.58,0,0,1-1.57,1.58H49.16V47.11A5.14,5.14,0,0,1,44,52.25ZM10.9,10.43a.09.09,0,0,0-.08.08V12.3a.09.09,0,0,0,.08.08H12a1.49,1.49,0,0,1,1.49,1.49V47.11a3.64,3.64,0,0,0,3.64,3.64H44a3.64,3.64,0,0,0,3.63-3.64V13.87a1.5,1.5,0,0,1,1.5-1.49h1.13a.08.08,0,0,0,.07-.08V10.51a.08.08,0,0,0-.07-.08Z"
                fill="none"
            />
            <path d="M45.12,13.88h-29a.75.75,0,0,1,0-1.5H45.12a.75.75,0,0,1,0,1.5Z" fill="none" />
            <path d="M24,17.7h-5a.75.75,0,0,1,0-1.5h5a.75.75,0,0,1,0,1.5Z" fill="none" />
            <path d="M24,21.8h-5a.75.75,0,0,1,0-1.5h5a.75.75,0,0,1,0,1.5Z" fill="none" />
            <path d="M24,25.9h-5a.75.75,0,0,1,0-1.5h5a.75.75,0,0,1,0,1.5Z" fill="none" />
            <path d="M24,30h-5a.75.75,0,0,1,0-1.5h5A.75.75,0,0,1,24,30Z" fill="none" />
            <path d="M24,34.1h-5a.75.75,0,0,1,0-1.5h5a.75.75,0,0,1,0,1.5Z" fill="none" />
            <path d="M24,38.19h-5a.75.75,0,0,1,0-1.5h5a.75.75,0,0,1,0,1.5Z" fill="none" />
            <path d="M24,42.29h-5a.75.75,0,0,1,0-1.5h5a.75.75,0,0,1,0,1.5Z" fill="none" />
            <path d="M24,46.39h-5a.75.75,0,0,1,0-1.5h5a.75.75,0,0,1,0,1.5Z" fill="none" />
            <path
                d="M21.25,46.39a.75.75,0,0,1-.75-.75V17A.75.75,0,0,1,22,17V45.64A.74.74,0,0,1,21.25,46.39Z"
                fill="none"
            />
            <path
                d="M42.31,49.34H18.87a3.55,3.55,0,0,1-3.55-3.55V16.48a.75.75,0,1,1,1.5,0V45.79a2.05,2.05,0,0,0,2.05,2.05H42.31a2.05,2.05,0,0,0,2.06-2.05V17a.75.75,0,1,1,1.5,0V45.79A3.56,3.56,0,0,1,42.31,49.34Z"
                fill="none"
            />
        </svg>
    ),
    equipolis: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M51.49,18.15H47.75V16.23a4.05,4.05,0,0,0-4-4.05H17.48a4.05,4.05,0,0,0-4.05,4.05v1.92H9.69a4.44,4.44,0,0,0-4.43,4.44v4.58a1.09,1.09,0,0,0,1.08,1.08h1v17A4,4,0,0,0,11.43,49H49.76a3.94,3.94,0,0,0,4.05-3.81v-17h1a1.09,1.09,0,0,0,1.09-1.08V22.59A4.44,4.44,0,0,0,51.49,18.15ZM43,18H18.23v-.55a.87.87,0,0,1,.86-.87h23a.86.86,0,0,1,.86.87Zm-28-1.78a2.55,2.55,0,0,1,2.55-2.55H43.7a2.55,2.55,0,0,1,2.55,2.55V18h-1.8v-.55a2.37,2.37,0,0,0-2.36-2.37h-23a2.37,2.37,0,0,0-2.36,2.37V18h-1.8Zm37.38,29a2.44,2.44,0,0,1-2.55,2.31H11.43A2.45,2.45,0,0,1,8.87,45.2v-17H21.39v1.94h18.4V28.25H52.31Zm-14-16.51H22.89V26.31h15.4Zm16.14-1.94H39.79V24.81H21.39v1.94H6.76V22.59a2.94,2.94,0,0,1,2.93-2.94h41.8a2.94,2.94,0,0,1,2.94,2.94Z"
                fill="none"
            />
            <path
                d="M42.24,35.29H22.89V35a1.78,1.78,0,0,0-1.78-1.78h-.52A1.78,1.78,0,0,0,18.81,35v2.16l-3.4-.06v-1a1.56,1.56,0,0,0-1.56-1.56h-.48a1.57,1.57,0,0,0-1.57,1.56v3.65a1.58,1.58,0,0,0,1.57,1.57h.48a1.57,1.57,0,0,0,1.56-1.57V38.63h3.4v2.16a1.78,1.78,0,0,0,1.78,1.78h.52a1.78,1.78,0,0,0,1.78-1.78v-.33H42.24a1.89,1.89,0,0,0,1.88-1.83h4.25a.75.75,0,0,0,0-1.5H44.12A1.89,1.89,0,0,0,42.24,35.29ZM13.85,39.83l-.55-.07.07-3.71.54.06Zm7.54,1a.27.27,0,0,1-.28.28h-.52a.28.28,0,0,1-.28-.28V35a.29.29,0,0,1,.28-.28h.52a.28.28,0,0,1,.28.28Zm21.24-2.21a.39.39,0,0,1-.39.38H23.38V36.79h2.15v1.09a.75.75,0,0,0,1.5,0V36.79h.73v1.09a.75.75,0,0,0,1.5,0V36.79h1v1.09a.75.75,0,0,0,1.5,0V36.79h1v1.09a.75.75,0,1,0,1.5,0V36.79h7.94a.39.39,0,0,1,.39.39Z"
                fill="none"
            />
        </svg>
    ),
    eraser: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8.086 2.207a2 2 0 0 1 2.828 0l3.879 3.879a2 2 0 0 1 0 2.828l-5.5 5.5A2 2 0 0 1 7.879 15H5.12a2 2 0 0 1-1.414-.586l-2.5-2.5a2 2 0 0 1 0-2.828zm2.121.707a1 1 0 0 0-1.414 0L4.16 7.547l5.293 5.293 4.633-4.633a1 1 0 0 0 0-1.414zM8.746 13.547 3.453 8.254 1.914 9.793a1 1 0 0 0 0 1.414l2.5 2.5a1 1 0 0 0 .707.293H7.88a1 1 0 0 0 .707-.293z" />
        </svg>
    ),
    escolaridades: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M52.18,50.18H50.69a1.88,1.88,0,0,1-2-2c0-.75,0-1.5,0-2.24V42.52a3.92,3.92,0,0,1,1.93-3.42l.2-.14c-.05-3.45-.05-6.91-.05-10.46V26.57L38,31.67c-2.06.82-4.12,1.63-6.17,2.47a3,3,0,0,1-2.32,0q-11.8-4.71-23.61-9.39a2.16,2.16,0,0,1-1.58-2.11,2.09,2.09,0,0,1,1.54-2l23.69-9.43a2.81,2.81,0,0,1,2.22,0l23.51,9.35a2.26,2.26,0,0,1,1.67,2,2.12,2.12,0,0,1-1.78,2.19c-.51.12-.68.23-.67,1.14.06,3.91,0,7.88,0,11.73v.92c0,.38.06.43.27.56a3.57,3.57,0,0,1,1.81,3.17c0,1.19,0,2.39,0,3.58v2.23a1.85,1.85,0,0,1-2,2Zm.13-25.82V28.5c0,3.55,0,7,0,10.47a1.5,1.5,0,0,1-.85,1.38,2.44,2.44,0,0,0-1.25,2.18v3.35c0,.75,0,1.5,0,2.25,0,.46.13.53.49.54,1.28,0,2.57,0,3.85,0,.42,0,.51-.1.51-.51V45.91c0-1.19,0-2.37,0-3.56A2.09,2.09,0,0,0,54,40.45a1.92,1.92,0,0,1-1-1.86v-.92c0-3.84,0-7.8,0-11.69a2.29,2.29,0,0,1,1.85-2.63c.54-.12.6-.42.6-.7s-.06-.4-.72-.66q-11.76-4.68-23.51-9.36a1.39,1.39,0,0,0-1.11,0Q18.22,17.34,6.37,22c-.59.24-.59.47-.59.63s0,.47.63.71Q18.23,28,30,32.77a1.54,1.54,0,0,0,1.21,0q3.07-1.26,6.18-2.47Z"
                fill="none"
            />
            <path
                d="M30.67,47.91a26.45,26.45,0,0,1-4.82-.45,30.4,30.4,0,0,1-10.76-4.35,5.08,5.08,0,0,1-2.42-4.38c0-2.16,0-4.28,0-6.53V28.28l13.51,5.36c.36.15.72.28,1.09.42a24.33,24.33,0,0,1,2.45,1,2.06,2.06,0,0,0,1.9,0q6-2.4,12-4.77l3.33-1.32.4-.14,1.24-.41v6.71c0,1.15,0,2.29,0,3.43A5.28,5.28,0,0,1,46,43.18,28.81,28.81,0,0,1,30.67,47.91ZM14.15,30.49V32.2c0,2.25,0,4.36,0,6.5a3.61,3.61,0,0,0,1.73,3.15A29,29,0,0,0,26.12,46c6.46,1.19,12.7-.14,19.09-4.09A3.79,3.79,0,0,0,47,38.5c0-1.14,0-2.27,0-3.4V30.49l-2.92,1.15c-4,1.59-8,3.17-12,4.77a3.52,3.52,0,0,1-3.13,0,24,24,0,0,0-2.3-.94L25.6,35Z"
                fill="none"
            />
        </svg>
    ),
    especialidades: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M29.62,27.72A11.23,11.23,0,1,0,18.42,16s0,0,0,.07v.05c0,.13,0,.25,0,.38A11.24,11.24,0,0,0,29.62,27.72Zm0-1.5a9.73,9.73,0,0,1-9.71-9.41h2.58a7,7,0,0,0,6.06-3.54l.19-.34.77,1.51a6.67,6.67,0,0,0,5.94,3.63,6.26,6.26,0,0,0,1.35-.14l2.49-.51A9.73,9.73,0,0,1,29.62,26.22Zm0-19.45a9.72,9.72,0,0,1,9.69,9.12l-2.82.59a5.16,5.16,0,0,1-5.64-2.71l-1.21-2.35a1,1,0,0,0-1.75,0l-.65,1.16a5.46,5.46,0,0,1-4.75,2.78H20A9.74,9.74,0,0,1,29.62,6.77Z"
                fill="none"
            />
            <path
                d="M10.86,55.91H50.33a2.08,2.08,0,0,0,2.08-2.07V44.73A15.3,15.3,0,0,0,37.12,29.44H35.88l-5.15,4.93-6.41-4.93h-.25A15.3,15.3,0,0,0,8.78,44.73v9.11A2.08,2.08,0,0,0,10.86,55.91Zm25.63-25h.63A13.8,13.8,0,0,1,50.91,44.73v9.11a.58.58,0,0,1-.58.57H43.62V48.86a.75.75,0,0,0-1.5,0v5.55H31.34V35.85ZM10.28,44.73A13.81,13.81,0,0,1,23.82,30.94l6,4.64V54.41H19.74V48.86a.75.75,0,0,0-1.5,0v5.55H10.86a.58.58,0,0,1-.58-.57Z"
                fill="none"
            />
            <path
                d="M17.14,43.41h1.8v1.81a1.38,1.38,0,0,0,1.38,1.37h2.87a1.38,1.38,0,0,0,1.38-1.37V43.41h1.81A1.38,1.38,0,0,0,27.75,42V39.16a1.38,1.38,0,0,0-1.37-1.38H24.57V36a1.38,1.38,0,0,0-1.38-1.38H20.32A1.38,1.38,0,0,0,18.94,36v1.8h-1.8a1.38,1.38,0,0,0-1.38,1.38V42A1.38,1.38,0,0,0,17.14,43.41Zm.12-4.13h3.18V36.1h2.63v3.18h3.18v2.63H23.07v3.18H20.44V41.91H17.26Z"
                fill="none"
            />
            <path
                d="M37.14,43.42h6.59a1.63,1.63,0,0,0,1.63-1.63v-1.3a1.63,1.63,0,0,0-1.63-1.64H37.14a1.64,1.64,0,0,0-1.64,1.64v1.3A1.64,1.64,0,0,0,37.14,43.42ZM37,40.49a.14.14,0,0,1,.14-.14h6.59a.13.13,0,0,1,.13.14v1.3a.13.13,0,0,1-.13.13H37.14a.13.13,0,0,1-.14-.13Z"
                fill="none"
            />
        </svg>
    ),
    estados_civil: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M17 3h2a2 2 0 0 1 2 2v2" />
            <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
            <path d="M3 7V5a2 2 0 0 1 2-2h2" />
            <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
            <path d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z" />
        </svg>
    ),
    estudios: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M11.43,55H33.27a.75.75,0,0,0,0-1.5H11.43A1.45,1.45,0,0,1,10,52V12.42A1.45,1.45,0,0,1,11.43,11h5.63v4.17H13.67A1.72,1.72,0,0,0,12,16.85V49.56a1.72,1.72,0,0,0,1.72,1.72H28.76a.75.75,0,1,0,0-1.5H13.67a.22.22,0,0,1-.22-.22V16.85a.22.22,0,0,1,.22-.22H37.41a.22.22,0,0,1,.22.22V33.93a.75.75,0,0,0,1.5,0V16.85a1.72,1.72,0,0,0-1.72-1.72H34V11h5.63a1.45,1.45,0,0,1,1.45,1.46V33.2a.75.75,0,0,0,1.5,0V12.42a3,3,0,0,0-3-3H34a1.46,1.46,0,0,0-1.45-1.28H29.3a3.83,3.83,0,0,0-7.52,0H18.52a1.46,1.46,0,0,0-1.44,1.28H11.43a3,3,0,0,0-2.95,3V52A3,3,0,0,0,11.43,55ZM22,9.68a1.28,1.28,0,0,0,1.26-1.09,2.33,2.33,0,0,1,4.62,0A1.26,1.26,0,0,0,29.1,9.68h3.42v5.45h-14l0-4.75a1,1,0,0,0,0-.17,1.13,1.13,0,0,0,0-.18V9.68Z"
                fill="none"
            />
            <path
                d="M26.4,18.35H24.68a1.07,1.07,0,0,0-1.07,1.08v2h-2a1.07,1.07,0,0,0-1.07,1.07v1.71a1.07,1.07,0,0,0,1.07,1.07h2v2a1.07,1.07,0,0,0,1.07,1.08H26.4a1.07,1.07,0,0,0,1.07-1.08v-2h2a1.07,1.07,0,0,0,1.07-1.07V22.46a1.07,1.07,0,0,0-1.07-1.07h-2v-2A1.07,1.07,0,0,0,26.4,18.35ZM29,22.89v.85H27A1.08,1.08,0,0,0,26,24.82v2h-.86v-2A1.08,1.08,0,0,0,24,23.74h-2v-.85h2a1.08,1.08,0,0,0,1.07-1.08v-2H26v2A1.08,1.08,0,0,0,27,22.89Z"
                fill="none"
            />
            <path
                d="M25.54,8.93a.59.59,0,0,0,.59-.6.58.58,0,0,0-.59-.59.59.59,0,0,0-.6.59A.6.6,0,0,0,25.54,8.93Z"
                fill="none"
            />
            <path d="M19.63,31.46H14.7V36.4h4.93Zm-1.5,3.44H16.2V33h1.93Z" fill="none" />
            <path d="M19.63,37.43H14.7v4.94h4.93Zm-1.5,3.44H16.2V38.93h1.93Z" fill="none" />
            <path d="M14.7,48.34h4.93V43.4H14.7Zm1.5-3.44h1.93v1.94H16.2Z" fill="none" />
            <path
                d="M30.5,33.93a.75.75,0,0,0-.75-.75H20.8a.75.75,0,0,0,0,1.5h9A.76.76,0,0,0,30.5,33.93Z"
                fill="none"
            />
            <path d="M20.8,40.65h4.47a.75.75,0,1,0,0-1.5H20.8a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M20.8,46.78h5.33a.75.75,0,0,0,0-1.5H20.8a.75.75,0,1,0,0,1.5Z" fill="none" />
            <path
                d="M28.38,45.9C31.5,51.9,39.26,55.84,39.6,56l.33.17.34-.17c.35-.17,8.62-4.36,11.52-10.69v0h0c1.56-3.45.82-5.9-.09-7.36a7.69,7.69,0,0,0-6.08-3.49,7.58,7.58,0,0,0-5.7,2.85,7.42,7.42,0,0,0-5.69-2.85,7.69,7.69,0,0,0-6.08,3.49c-.9,1.44-1.63,3.87-.13,7.26,0,0,0,.05,0,.08A.75.75,0,0,0,28.38,45.9Zm11.55,8.59c-1.42-.77-7-4-9.76-8.47h1.57a.88.88,0,0,0,.83-.61l.27-.85L34,46.64a1,1,0,0,0,1.85-.28l.72-3.45,1.69,6.83a1,1,0,0,0,1,.77h0a1,1,0,0,0,1-.74l1.71-6.14,1,3.08a.93.93,0,0,0,1.73.1l1-2.19.58,1.17,3.72,0C47.16,50.37,41.39,53.71,39.93,54.49ZM29.43,38.72a6.17,6.17,0,0,1,4.85-2.78h.13c3,0,4.87,3,4.89,3l.64,1,.63-1s1.91-3,4.88-3h.14a6.17,6.17,0,0,1,4.85,2.78,6,6,0,0,1,.16,5.54l-3.54,0L46.4,42.9a.93.93,0,0,0-.87-.55,1,1,0,0,0-.86.57l-.83,1.88L42.62,41a.86.86,0,0,0-.78-.57l-.62.06-2,7.11-1.92-7.74a.85.85,0,0,0-.83-.66h0a.85.85,0,0,0-.82.69l-1,4.86-1.13-2.06a.91.91,0,0,0-.9-.47.89.89,0,0,0-.78.63l-.55,1.7H29.37A6.07,6.07,0,0,1,29.43,38.72Z"
                fill="none"
            />
        </svg>
    ),
    exploracion: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M48.74,24.33A11,11,0,1,0,47.61,40.8l6.58,6.58c.35.35,1.1.16,1.68-.42s.76-1.33.41-1.68l-6.57-6.57A11,11,0,0,0,48.74,24.33ZM34.3,38.77a9.46,9.46,0,1,1,13.38,0A9.46,9.46,0,0,1,34.3,38.77Z"
                fill="none"
            />
            <path
                d="M47.23,25.84a8.84,8.84,0,1,0,2.58,6.24A8.79,8.79,0,0,0,47.23,25.84ZM46.17,37.26A7.32,7.32,0,0,1,35.81,26.91,7.32,7.32,0,0,1,46.17,37.26Z"
                fill="none"
            />
            <path
                d="M7.23,52.84H51.86a2.5,2.5,0,0,0,2.5-2.5V49.15a.75.75,0,1,0-1.5,0v1.19a1,1,0,0,1-1,1H7.23a1,1,0,0,1-1-1V18.57H52.86V39.05a.75.75,0,0,0,1.5,0V10.85a2.5,2.5,0,0,0-2.5-2.5H7.23a2.5,2.5,0,0,0-2.5,2.5V50.34A2.5,2.5,0,0,0,7.23,52.84Zm0-43H51.86a1,1,0,0,1,1,1v6.22H6.23V10.85A1,1,0,0,1,7.23,9.85Z"
                fill="none"
            />
            <path
                d="M17.55,29.11a2.65,2.65,0,0,0-2.2,1.17L12.91,29a.75.75,0,1,0-.72,1.32l2.7,1.45v0a2.66,2.66,0,1,0,5.31,0,3,3,0,0,0,0-.42l4-3.41a2.57,2.57,0,0,0,1.29.35,2.63,2.63,0,0,0,1.9-.82l1.21.71a.76.76,0,0,0,.38.11.77.77,0,0,0,.65-.37.75.75,0,0,0-.27-1L28,26.14a2.76,2.76,0,0,0,0-.51,2.66,2.66,0,0,0-5.31,0,2.6,2.6,0,0,0,.32,1.24L19.48,30A2.64,2.64,0,0,0,17.55,29.11Zm7.88-4.63a1.16,1.16,0,1,1-1.16,1.15A1.15,1.15,0,0,1,25.43,24.48Zm-7.88,8.45a1.16,1.16,0,1,1,1.15-1.16A1.16,1.16,0,0,1,17.55,32.93Z"
                fill="none"
            />
            <path
                d="M11.43,46.9a.76.76,0,0,0,.75.75h27a.75.75,0,0,0,0-1.5H36.59V44a.75.75,0,1,0-1.5,0v2.14H32.31v-5.8a.75.75,0,0,0-1.5,0v5.8H28.55v-12a1.88,1.88,0,0,0-1.88-1.88h-2a1.88,1.88,0,0,0-1.88,1.88v12H20.37V38.89A1.88,1.88,0,0,0,18.49,37h-2a1.88,1.88,0,0,0-1.88,1.88v7.26H12.18A.75.75,0,0,0,11.43,46.9ZM24.28,34.16a.38.38,0,0,1,.38-.38h2a.38.38,0,0,1,.38.38v12H24.28ZM16.1,38.89a.38.38,0,0,1,.38-.38h2a.38.38,0,0,1,.38.38v7.26H16.1Z"
                fill="none"
            />
            <path
                d="M11.05,14.74a1.11,1.11,0,1,0-1.11-1.11A1.11,1.11,0,0,0,11.05,14.74Zm0-1.5a.38.38,0,0,1,.39.39.39.39,0,0,1-.39.39.4.4,0,0,1-.39-.39A.39.39,0,0,1,11.05,13.24Z"
                fill="none"
            />
            <path
                d="M14.48,14.74a1.11,1.11,0,1,0-1.11-1.11A1.12,1.12,0,0,0,14.48,14.74Zm0-1.5a.38.38,0,0,1,.39.39.39.39,0,1,1-.77,0A.38.38,0,0,1,14.48,13.24Z"
                fill="none"
            />
            <path
                d="M18.23,14.74a1.11,1.11,0,1,0-1.11-1.11A1.12,1.12,0,0,0,18.23,14.74Zm0-1.5a.38.38,0,0,1,.39.39.39.39,0,1,1-.77,0A.38.38,0,0,1,18.23,13.24Z"
                fill="none"
            />
            <path d="M22.09,14.38H48.51a.75.75,0,0,0,0-1.5H22.09a.75.75,0,0,0,0,1.5Z" fill="none" />
        </svg>
    ),
    eye: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
            <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
        </svg>
    ),
    eye_slash: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z" />
            <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829" />
            <path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z" />
        </svg>
    ),
    file_type: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path d="M11 18h2" />
            <path d="M12 12v6" />
            <path d="M9 13v-.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v.5" />
        </svg>
    ),
    floppy: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M11 2H9v3h2z" />
            <path d="M1.5 0h11.586a1.5 1.5 0 0 1 1.06.44l1.415 1.414A1.5 1.5 0 0 1 16 2.914V14.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 14.5v-13A1.5 1.5 0 0 1 1.5 0M1 1.5v13a.5.5 0 0 0 .5.5H2v-4.5A1.5 1.5 0 0 1 3.5 9h9a1.5 1.5 0 0 1 1.5 1.5V15h.5a.5.5 0 0 0 .5-.5V2.914a.5.5 0 0 0-.146-.353l-1.415-1.415A.5.5 0 0 0 13.086 1H13v4.5A1.5 1.5 0 0 1 11.5 7h-7A1.5 1.5 0 0 1 3 5.5V1H1.5a.5.5 0 0 0-.5.5m3 4a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V1H4zM3 15h10v-4.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5z" />
        </svg>
    ),
    gear: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0" />
            <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z" />
        </svg>
    ),
    git_branch: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M15 6a9 9 0 0 0-9 9V3" />
            <circle cx="18" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
        </svg>
    ),
    group: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M3 7V5c0-1.1.9-2 2-2h2" />
            <path d="M17 3h2c1.1 0 2 .9 2 2v2" />
            <path d="M21 17v2c0 1.1-.9 2-2 2h-2" />
            <path d="M7 21H5c-1.1 0-2-.9-2-2v-2" />
            <rect width="7" height="5" x="7" y="7" rx="1" />
            <rect width="7" height="5" x="10" y="12" rx="1" />
        </svg>
    ),
    grupo_rh: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M46.52,29.85,30.59,2.77,14.67,29.85a18.47,18.47,0,1,0,31.85,0ZM42.59,51.21A17,17,0,0,1,16,30.61L30.59,5.73,45.22,30.61A17,17,0,0,1,42.59,51.21Z"
                fill="none"
            />
            <path
                d="M29,39.17a2.9,2.9,0,0,0,.58-1.91,3.68,3.68,0,0,0-.17-1.11,2.82,2.82,0,0,0-.5-.92,2.47,2.47,0,0,0-.76-.61,2.44,2.44,0,0,0-.79-.25,8,8,0,0,0-1.06-.06h-3a1.09,1.09,0,0,0-.87.31,1.62,1.62,0,0,0-.26,1v8.25a1.68,1.68,0,0,0,.24,1,.8.8,0,0,0,.68.34.81.81,0,0,0,.66-.32,1.63,1.63,0,0,0,.26-1V40.45h.64a1.89,1.89,0,0,1,.81.15,1.75,1.75,0,0,1,.64.57,8.28,8.28,0,0,1,.71,1.22l.74,1.44c.17.35.31.6.41.78a1.57,1.57,0,0,0,.36.44.83.83,0,0,0,.52.17.85.85,0,0,0,.46-.12.82.82,0,0,0,.31-.33.84.84,0,0,0,.12-.42,2.76,2.76,0,0,0-.2-.75A10,10,0,0,0,29,42.38a9.2,9.2,0,0,0-.8-1.28,3.78,3.78,0,0,0-.93-.91A3.13,3.13,0,0,0,29,39.17Zm-1.53-.88a1.27,1.27,0,0,1-.69.46,3.9,3.9,0,0,1-1.11.14H24v-3h1.7A3.26,3.26,0,0,1,27,36.1a1.24,1.24,0,0,1,.53.51,1.57,1.57,0,0,1,.19.79A1.45,1.45,0,0,1,27.48,38.29Z"
                fill="none"
            />
            <path
                d="M37.4,44.88a.78.78,0,0,0,.66.34.8.8,0,0,0,.67-.33,1.55,1.55,0,0,0,.26-1V35.44a1.61,1.61,0,0,0-.25-1,.85.85,0,0,0-.68-.32.8.8,0,0,0-.66.33,1.64,1.64,0,0,0-.25,1v3.08h-4V35.44a1.6,1.6,0,0,0-.26-1,.82.82,0,0,0-.67-.32.8.8,0,0,0-.67.33,1.65,1.65,0,0,0-.24,1v8.45a1.61,1.61,0,0,0,.25,1,.76.76,0,0,0,.66.34.82.82,0,0,0,.67-.33,1.62,1.62,0,0,0,.26-1v-3.6h4v3.6A1.61,1.61,0,0,0,37.4,44.88Z"
                fill="none"
            />
            <path
                d="M43.08,42.81a.74.74,0,0,0-.92.53,12,12,0,1,1-.26-7.12.75.75,0,1,0,1.42-.5,13.49,13.49,0,1,0,.29,8A.75.75,0,0,0,43.08,42.81Z"
                fill="none"
            />
            <path
                d="M43.3,39.15a.76.76,0,0,0-.73.77v.31a.75.75,0,1,0,1.5,0v-.35A.74.74,0,0,0,43.3,39.15Z"
                fill="none"
            />
        </svg>
    ),
    grupo_sanguineo: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M20.76,47.65A14.34,14.34,0,0,0,25,47a.75.75,0,0,0,.5-.94.74.74,0,0,0-.93-.49,13,13,0,0,1-15-19l11.17-19,9.9,16.85a.75.75,0,1,0,1.3-.76l-11.2-19L8.31,25.86A14.46,14.46,0,0,0,20.76,47.65Z"
                fill="none"
            />
            <path
                d="M19.24,29.78a3.26,3.26,0,0,0-1.87-.53,3.31,3.31,0,0,0-1.44.3,2.87,2.87,0,0,0-1.07.86,3.86,3.86,0,0,0-.68,1.36A6.39,6.39,0,0,0,14,33.52a6.91,6.91,0,0,0,.22,1.74,4.06,4.06,0,0,0,.66,1.37,3,3,0,0,0,1.09.89,3.38,3.38,0,0,0,1.48.31,3.31,3.31,0,0,0,1.47-.31A2.79,2.79,0,0,0,20,36.64a4.1,4.1,0,0,0,.66-1.36,6.35,6.35,0,0,0,.22-1.75,5.78,5.78,0,0,0-.4-2.26A3.18,3.18,0,0,0,19.24,29.78Zm-.12,5.4a2.08,2.08,0,0,1-.73,1,1.67,1.67,0,0,1-1,.33,1.74,1.74,0,0,1-.79-.19,1.85,1.85,0,0,1-.63-.56,3.21,3.21,0,0,1-.43-1,5.05,5.05,0,0,1-.15-1.28,4.84,4.84,0,0,1,.15-1.26,2.87,2.87,0,0,1,.42-.93,1.8,1.8,0,0,1,.62-.55,1.62,1.62,0,0,1,.79-.19,1.72,1.72,0,0,1,1.06.34,2.2,2.2,0,0,1,.71,1,5.18,5.18,0,0,1,0,3.24Z"
                fill="none"
            />
            <polygon
                points="24.76 34.34 26.6 34.34 26.6 32.86 24.76 32.86 24.76 30.69 23.52 30.69 23.52 32.86 21.68 32.86 21.68 34.34 23.52 34.34 23.52 36.5 24.76 36.5 24.76 34.34"
                fill="none"
            />
            <path
                d="M28.19,27.44a.75.75,0,0,0,0-1.06,10.6,10.6,0,1,0-7.41,18.17,10.33,10.33,0,0,0,3.13-.48.74.74,0,0,0,.5-.93.75.75,0,0,0-.94-.5,9.1,9.1,0,1,1,3.67-15.19A.75.75,0,0,0,28.19,27.44Z"
                fill="none"
            />
            <path
                d="M30.15,51.4A14.45,14.45,0,0,0,52.83,33.86L40.37,12.67,27.91,33.86A14.46,14.46,0,0,0,30.15,51.4ZM40.37,15.63l11.17,19a13,13,0,1,1-22.33,0Z"
                fill="none"
            />
            <path
                d="M37.63,38.18a2,2,0,0,0-.2-.45,1.07,1.07,0,0,0-.32-.35.87.87,0,0,0-.5-.13.85.85,0,0,0-.49.13,1.07,1.07,0,0,0-.32.35,3.12,3.12,0,0,0-.23.54l-.18.56-1.8,5.38c-.07.22-.13.39-.16.51a1.48,1.48,0,0,0,0,.35.75.75,0,0,0,.21.52.61.61,0,0,0,.47.24.52.52,0,0,0,.46-.22,4.49,4.49,0,0,0,.33-.84l.34-1.06H38l.34,1,.16.44a1.41,1.41,0,0,0,.18.37.55.55,0,0,0,.2.2.61.61,0,0,0,.28.07.6.6,0,0,0,.49-.24.79.79,0,0,0,.21-.53,2.91,2.91,0,0,0-.22-.89l-1.83-5.35C37.76,38.55,37.69,38.34,37.63,38.18Zm-2.07,4.26,1-3.42,1.06,3.42Z"
                fill="none"
            />
            <polygon
                points="43.65 44.49 43.65 42.34 45.49 42.34 45.49 40.85 43.65 40.85 43.65 38.69 42.41 38.69 42.41 40.85 40.58 40.85 40.58 42.34 42.41 42.34 42.41 44.49 43.65 44.49"
                fill="none"
            />
            <path
                d="M40.37,52.54a10.62,10.62,0,0,0,10.24-7.82.76.76,0,0,0-.53-.92.75.75,0,0,0-.92.53,9.1,9.1,0,1,1-.2-5.4.75.75,0,1,0,1.42-.5,10.6,10.6,0,1,0-10,14.11Z"
                fill="none"
            />
            <path d="M49.47,41.73V42A.75.75,0,0,0,51,42V41.7a.75.75,0,0,0-1.5,0Z" fill="none" />
        </svg>
    ),
    heart_handshake: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
        </svg>
    ),
    hospital: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M8.5 5.034v1.1l.953-.55.5.867L9 7l.953.55-.5.866-.953-.55v1.1h-1v-1.1l-.953.55-.5-.866L7 7l-.953-.55.5-.866.953.55v-1.1zM13.25 9a.25.25 0 0 0-.25.25v.5c0 .138.112.25.25.25h.5a.25.25 0 0 0 .25-.25v-.5a.25.25 0 0 0-.25-.25zM13 11.25a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25zm.25 1.75a.25.25 0 0 0-.25.25v.5c0 .138.112.25.25.25h.5a.25.25 0 0 0 .25-.25v-.5a.25.25 0 0 0-.25-.25zm-11-4a.25.25 0 0 0-.25.25v.5c0 .138.112.25.25.25h.5A.25.25 0 0 0 3 9.75v-.5A.25.25 0 0 0 2.75 9zm0 2a.25.25 0 0 0-.25.25v.5c0 .138.112.25.25.25h.5a.25.25 0 0 0 .25-.25v-.5a.25.25 0 0 0-.25-.25zM2 13.25a.25.25 0 0 1 .25-.25h.5a.25.25 0 0 1 .25.25v.5a.25.25 0 0 1-.25.25h-.5a.25.25 0 0 1-.25-.25z" />
            <path d="M5 1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1a1 1 0 0 1 1 1v4h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h3V3a1 1 0 0 1 1-1zm2 14h2v-3H7zm3 0h1V3H5v12h1v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1zm0-14H6v1h4zm2 7v7h3V8zm-8 7V8H1v7z" />
        </svg>
    ),
    house: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z" />
        </svg>
    ),
    huella_agregar: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 61.19 61.19">
            <path d="M30.43,27.31c-1.94,0-3.22,1.39-3.29,3.63a18.66,18.66,0,0,1-8.72,15.63c-.61.41-1.29.74-1.94,1.09s-1.67.77-2.17-.3.38-1.38,1.11-1.75a16.54,16.54,0,0,0,9-11.4,16.39,16.39,0,0,0,.41-3.7A5.5,5.5,0,0,1,30.08,25a5.62,5.62,0,0,1,5.85,4.51c.16.87.38,1.95-.85,2.19s-1.27-.78-1.43-1.65A3.2,3.2,0,0,0,30.43,27.31Z" />
            <path d="M8.54,36.21c-.74,0-1.35-.23-1.45-1s.4-1.22,1.23-1.36c2.3-.38,3.1-1.37,3.15-3.74a19,19,0,0,1,14.59-18c.81-.18,1.58-.22,1.84.71s-.48,1.35-1.33,1.57A16.46,16.46,0,0,0,13.81,30.56,5.66,5.66,0,0,1,8.54,36.21Z" />
            <path d="M22.7,30.27c-.21,6.53-3.13,11.25-9.25,13.84a5.13,5.13,0,0,1-.69.25c-.68.18-1.35.19-1.6-.62s.13-1.27.94-1.56a12.21,12.21,0,0,0,6.58-5.33,11.86,11.86,0,0,0,1.72-6.24A11.2,11.2,0,0,1,20.5,29c.1-.76.48-1.4,1.33-1.29s1.12.73,1,1.55C22.76,29.57,22.74,29.92,22.7,30.27Z" />
            <path d="M35.31,37.05A27,27,0,0,1,33.64,42a27.58,27.58,0,0,1-8.17,10.48c-.66.53-1.36,1-2.06.19s-.07-1.44.59-2a25.49,25.49,0,0,0,8.93-13.58c.22-.81.53-1.45,1.49-1.26A1,1,0,0,1,35.31,37.05Z" />
            <path d="M49.16,35.36a40.43,40.43,0,0,1-3.75,13,1,1,0,0,1-1.59.58,1.12,1.12,0,0,1-.42-1.65,38.41,38.41,0,0,0,3.43-12c.08-.71.41-1.26,1.22-1.22A1.1,1.1,0,0,1,49.16,35.36Z" />
            <path d="M7,29.79a23.42,23.42,0,0,1,3.45-11.44c.48-.78,1-1.77,2-1.16s.44,1.51,0,2.28A20.73,20.73,0,0,0,9.34,29.92c0,.91-.08,1.86-1.24,1.79S7,30.67,7,29.79Z" />
            <path d="M31.58,31.7A23,23,0,0,1,30,39.2c-.3.77-.7,1.59-1.72,1.13s-.73-1.24-.4-2a20.88,20.88,0,0,0,1.45-7.11c0-.85.1-1.73,1.16-1.71s1.16.89,1.1,1.75A3.16,3.16,0,0,0,31.58,31.7Z" />
            <path d="M19.36,51a1,1,0,0,1-1.06-.74,1.06,1.06,0,0,1,.42-1.32A24.39,24.39,0,0,0,25,43.49a1,1,0,0,1,1.47-.13,1,1,0,0,1,.3,1.44,20.76,20.76,0,0,1-7,6.13A1.15,1.15,0,0,1,19.36,51Z" />
            <path d="M34.65,14.49a10.23,10.23,0,0,1,.79-2.17L35,12.19c-.87-.22-1.77-.43-2,.75s.63,1.27,1.45,1.48Z" />
            <path d="M49,26.84a10.77,10.77,0,0,1-2.27.65,18,18,0,0,1,.3,2.46c0,.9.09,1.85,1.27,1.76,1-.07,1.13-1,1.06-1.81A19.38,19.38,0,0,0,49,26.84Z" />
            <path d="M34.33,17a2.83,2.83,0,0,1,0-.29A20.84,20.84,0,0,0,29,16.13c-6.57,0-12.94,6.29-13.08,14.24a7.58,7.58,0,0,1-5.79,7.72c-.76.24-1.53.53-1.26,1.5s1.07,1,1.94.72a10,10,0,0,0,7.45-9.54c.07-5.27,2.45-9.11,7.18-11.27a11.39,11.39,0,0,1,9.1-.43A9.93,9.93,0,0,1,34.33,17Z" />
            <path d="M42.17,27.27a19,19,0,0,1,.24,7.52,34,34,0,0,1-6.23,16c-.5.7-.93,1.45,0,2.06s1.53-.17,2-.86A36.34,36.34,0,0,0,45,32a21.1,21.1,0,0,0-.35-4.4A10.5,10.5,0,0,1,42.17,27.27Z" />
            <path d="M35.56,22a10.25,10.25,0,0,0-6.71-1.27,9.57,9.57,0,0,0-6.57,4c-.48.64-.6,1.32.12,1.83a1.11,1.11,0,0,0,1.67-.38,5.89,5.89,0,0,1,.67-.81,7.53,7.53,0,0,1,8.2-2.07,7.45,7.45,0,0,1,5.18,6.82c.27,8.36-2.74,15.46-8.45,21.49-.57.61-1.16,1.25-.38,2s1.43.2,2-.41a31.7,31.7,0,0,0,9.18-20.74,13.91,13.91,0,0,0-1.35-6.56A10.68,10.68,0,0,1,35.56,22Z" />
            <path d="M38.42,8.64A24.31,24.31,0,0,0,30.13,7.2a18.19,18.19,0,0,0-3.83.34,22.79,22.79,0,0,0-8.79,3.54c-.63.42-.91,1-.48,1.64a1.11,1.11,0,0,0,1.69.29l.63-.39a21,21,0,0,1,17.28-2.2A11.16,11.16,0,0,1,38.42,8.64Z" />
            <path d="M52.91,24.07A10.84,10.84,0,0,1,51,25.78,22.13,22.13,0,0,1,51.53,30c0,.85.09,1.74,1.15,1.73s1.2-1,1.17-1.87A23.84,23.84,0,0,0,52.91,24.07Z" />
            <path d="M45,7.37A9.64,9.64,0,1,0,54.61,17,9.65,9.65,0,0,0,45,7.37Zm6.66,10.05a.81.81,0,0,1-.81.81H46.19v4.63a.81.81,0,0,1-.81.81h-.82a.81.81,0,0,1-.81-.81V18.23H39.12a.81.81,0,0,1-.81-.81V16.6a.82.82,0,0,1,.81-.81h4.63V11.16a.81.81,0,0,1,.81-.81h.82a.81.81,0,0,1,.81.81v4.63h4.63a.81.81,0,0,1,.81.81Z" />
        </svg>
    ),
    huella_buscar: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="currentColor">
            <path
                fill="none"
                stroke="currentColor"
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M54,47.9,41.44,35.39a16.6,16.6,0,1,0-3.21,3.22l12.51,12.5c.64.65,1.88.45,2.77-.44S54.6,48.55,54,47.9ZM17.82,35.71a14.65,14.65,0,1,1,20.73,0A14.6,14.6,0,0,1,17.82,35.71Z"
            />
            <path d="M19.36,51a1,1,0,0,1-1.06-.74,1.06,1.06,0,0,1,.42-1.32A24.39,24.39,0,0,0,25,43.49a1,1,0,0,1,1.47-.13,1,1,0,0,1,.3,1.44,20.76,20.76,0,0,1-7,6.13A1.15,1.15,0,0,1,19.36,51Z" />
            <path d="M34.41,14.42a17.75,17.75,0,0,1,2,.63,12.81,12.81,0,0,0-3.42-2C32.83,14,33.64,14.22,34.41,14.42Z" />
            <path d="M46.3,25.6A17.24,17.24,0,0,1,47.07,30c0,.9.09,1.85,1.27,1.76,1-.07,1.13-1,1.06-1.81a18.82,18.82,0,0,0-4.47-11.51A18.13,18.13,0,0,1,46.3,25.6Z" />
            <path d="M15.09,24.16A16.47,16.47,0,0,1,26.57,14.4c.85-.22,1.61-.53,1.33-1.57a1,1,0,0,0-.39-.6A13.11,13.11,0,0,0,15.09,24.16Z" />
            <path d="M11.23,31.81C10.85,33,10,33.59,8.32,33.87,7.49,34,7,34.4,7.09,35.23s.71,1,1.45,1a5.29,5.29,0,0,0,3.86-1.92A17,17,0,0,1,11.23,31.81Z" />
            <path d="M12.05,17c-.76-.13-1.18.66-1.58,1.32A23.42,23.42,0,0,0,7,29.79C7,30.67,7,31.65,8.1,31.71s1.22-.88,1.24-1.79a20.69,20.69,0,0,1,.7-4.81A18.05,18.05,0,0,1,12.05,17Z" />
            <path d="M40.53,12.06A21,21,0,0,1,51.53,30c0,.85.09,1.74,1.15,1.73s1.2-1,1.17-1.87A23.46,23.46,0,0,0,30.13,7.2c-.39,0-.82,0-1.27,0A18,18,0,0,1,40.53,12.06Z" />
            <path d="M25.44,19.5c4.76-2.17,9.23-1.3,13.2,2.08.65.55,1.3,1.11,2,.31l.12-.16a13,13,0,0,0-.71-1.95c-2.77-2.42-6-3.69-11.1-3.65-6.5,0-12.81,6.17-13.06,14a13,13,0,0,0,1.91,3.33,10.08,10.08,0,0,0,.41-2.7C18.33,25.5,20.71,21.66,25.44,19.5Z" />
            <path d="M13.62,36.15a9,9,0,0,1-3.49,1.94c-.76.24-1.53.53-1.26,1.5s1.07,1,1.94.72a10,10,0,0,0,4.29-2.39A19,19,0,0,1,13.62,36.15Z" />
            <path d="M22.81,29.23c.14-.82-.15-1.45-1-1.55S20.6,28.21,20.5,29a11.2,11.2,0,0,0-.1,1.64,11.54,11.54,0,0,1-.9,4.6,13.31,13.31,0,0,0,1.89,1.39,17.49,17.49,0,0,0,1.31-6.33C22.74,29.92,22.76,29.57,22.81,29.23Z" />
            <path d="M16.68,39.39a12.58,12.58,0,0,1-4.58,2.79c-.81.29-1.18.76-.94,1.56s.92.8,1.6.62a5.13,5.13,0,0,0,.69-.25,15.94,15.94,0,0,0,5.14-3.37A17.83,17.83,0,0,1,16.68,39.39Z" />
            <path d="M27.14,30.94c.07-2.24,1.35-3.64,3.29-3.63a3.2,3.2,0,0,1,3.22,2.74c.16.87.24,1.87,1.43,1.65s1-1.32.85-2.19A5.62,5.62,0,0,0,30.08,25a5.5,5.5,0,0,0-5.2,5.51,16.39,16.39,0,0,1-.41,3.7,19,19,0,0,1-1.15,3.34,13,13,0,0,0,2.26.67A20,20,0,0,0,27.14,30.94Z" />
            <path d="M20.53,41.79a17.45,17.45,0,0,1-5.11,3.82c-.73.37-1.59.74-1.11,1.75s1.38.71,2.17.3,1.33-.68,1.94-1.09a21.09,21.09,0,0,0,4.4-3.89A19.35,19.35,0,0,1,20.53,41.79Z" />
            <path d="M37.63,40.83c-.48.29-1,.55-1.46.79a31.18,31.18,0,0,1-6.5,10c-.57.61-1.16,1.25-.38,2s1.43.2,2-.41a32.88,32.88,0,0,0,7.28-11.41Z" />
            <path d="M38.85,33a13.17,13.17,0,0,0,1.53-2.8c-.76-6.53-5.45-10.32-11.53-9.53a9.57,9.57,0,0,0-6.57,4c-.48.64-.6,1.32.12,1.83a1.11,1.11,0,0,0,1.67-.38,5.25,5.25,0,0,1,.67-.81,7.53,7.53,0,0,1,8.2-2.07,7.45,7.45,0,0,1,5.18,6.82A28.68,28.68,0,0,1,38,33.57,7.83,7.83,0,0,1,38.85,33Z" />
            <path d="M31.58,31.22c.06-.86,0-1.73-1.1-1.75s-1.13.86-1.16,1.71a20.88,20.88,0,0,1-1.45,7.11,1.34,1.34,0,0,0-.07.18,13.14,13.14,0,0,0,2.5-.17,23.36,23.36,0,0,0,1.28-6.6A3.16,3.16,0,0,1,31.58,31.22Z" />
            <path d="M34.42,35.86c-1-.19-1.27.45-1.49,1.26,0,.18-.11.36-.17.54a12.36,12.36,0,0,0,2.44-1.22A1,1,0,0,0,34.42,35.86Z" />
            <path d="M30.35,43.35A25.48,25.48,0,0,1,24,50.7c-.66.52-1.32,1.1-.59,2s1.4.34,2.06-.19a27.57,27.57,0,0,0,7.8-9.72A18.23,18.23,0,0,1,30.35,43.35Z" />
            <path d="M43.67,34.79l1,1A34.61,34.61,0,0,0,45,32.23,18,18,0,0,1,43.67,34.79Z" />
            <path d="M40.22,43.42a35.63,35.63,0,0,1-4,7.34c-.5.7-.93,1.45,0,2.06s1.53-.17,2-.86A37.86,37.86,0,0,0,42,45.18Z" />
            <path d="M48.44,39.56a41.36,41.36,0,0,0,.72-4.2,1.1,1.1,0,0,0-1.11-1.27c-.81,0-1.14.51-1.22,1.22s-.2,1.54-.34,2.3Z" />
            <path d="M43.61,46.81l-.21.47a1.12,1.12,0,0,0,.42,1.65,1,1,0,0,0,1.5-.41Z" />
        </svg>
    ),
    indicacion: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M34.05,7H22.71a3,3,0,0,0-2.38-1.19H12.58a3,3,0,0,0-3,3v7.75a3,3,0,0,0,3,3h7.75a3,3,0,0,0,2.59-1.51H49l2.75-5.69L48.7,7H36.8a.75.75,0,0,0,0,1.5h11L50,12.41l-2,4.14H23.34V8.8a1.75,1.75,0,0,0,0-.32H34.05a.75.75,0,0,0,0-1.5ZM20.33,18.06H12.58a1.51,1.51,0,0,1-1.5-1.51V8.8a1.51,1.51,0,0,1,1.5-1.51h7.75A1.52,1.52,0,0,1,21.84,8.8v7.75A1.52,1.52,0,0,1,20.33,18.06Z"
                fill="none"
            />
            <polygon
                points="15.13 10.67 15.95 10.67 15.95 16.16 16.74 16.16 16.74 9.96 15.13 9.96 15.13 10.67"
                fill="none"
            />
            <path d="M25.22,15.16h9.05a.75.75,0,0,0,0-1.5H25.22a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M25.22,12h5.16a.75.75,0,0,0,0-1.5H25.22a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path
                d="M9.58,33.34a3,3,0,0,0,3,3h7.75a3,3,0,0,0,2.59-1.51H49l2.75-5.69-3-5.38h-26a3,3,0,0,0-2.38-1.18H12.58a3,3,0,0,0-3,3Zm38.24-8.07L50,29.2l-2,4.14H23.34V25.59a1.75,1.75,0,0,0,0-.32Zm-36.74.32a1.5,1.5,0,0,1,1.5-1.5h7.75a1.51,1.51,0,0,1,1.51,1.5v7.75a1.52,1.52,0,0,1-1.51,1.51H12.58a1.51,1.51,0,0,1-1.5-1.51Z"
                fill="none"
            />
            <path
                d="M17.9,32.23H15c.56-.45,1-.85,1.38-1.19a5.89,5.89,0,0,0,1-1.18,2.58,2.58,0,0,0,.42-1.38,1.78,1.78,0,0,0-.51-1.35,2.22,2.22,0,0,0-2.82,0,2.09,2.09,0,0,0-.58,1.49h.75a1.59,1.59,0,0,1,.35-1,1.15,1.15,0,0,1,.9-.36,1.09,1.09,0,0,1,.87.32,1.34,1.34,0,0,1,.27.88,2.11,2.11,0,0,1-.42,1.2,7,7,0,0,1-1,1.18c-.41.37-1,.85-1.71,1.43v.56H17.9Z"
                fill="none"
            />
            <path d="M25.22,32h9.05a.75.75,0,0,0,0-1.5H25.22a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M25.22,28.81h5.16a.75.75,0,0,0,0-1.5H25.22a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path
                d="M36.8,40.56a.75.75,0,0,0,0,1.5h11L50,46l-2,4.14H23.34V42.39a1.86,1.86,0,0,0,0-.33H34.05a.75.75,0,0,0,0-1.5H22.71a3,3,0,0,0-2.38-1.18H12.58a3,3,0,0,0-3,3v7.74a3,3,0,0,0,3,3h7.75a3,3,0,0,0,2.59-1.51H49l2.75-5.69-3-5.38ZM20.33,51.64H12.58a1.51,1.51,0,0,1-1.5-1.51V42.39a1.5,1.5,0,0,1,1.5-1.51h7.75a1.51,1.51,0,0,1,1.51,1.51v7.74A1.52,1.52,0,0,1,20.33,51.64Z"
                fill="none"
            />
            <path
                d="M16.93,46.48v0a1.34,1.34,0,0,0,.79-.49A1.42,1.42,0,0,0,18,45a1.49,1.49,0,0,0-.22-.81,1.55,1.55,0,0,0-.64-.57,2.28,2.28,0,0,0-1-.21,2.15,2.15,0,0,0-1.42.44,1.67,1.67,0,0,0-.61,1.23h.76a1.1,1.1,0,0,1,.39-.73,1.3,1.3,0,0,1,.85-.28,1.22,1.22,0,0,1,.85.28.92.92,0,0,1,.29.73.85.85,0,0,1-.4.78,2.23,2.23,0,0,1-1.19.26h-.21v.65h.2a2.38,2.38,0,0,1,1.3.29,1,1,0,0,1,.42.92,1.09,1.09,0,0,1-.31.81,1.23,1.23,0,0,1-.91.31,1.41,1.41,0,0,1-1-.32,1.31,1.31,0,0,1-.42-.84H14a1.83,1.83,0,0,0,.65,1.35,2.31,2.31,0,0,0,1.49.47,2.38,2.38,0,0,0,1.07-.22,1.53,1.53,0,0,0,.67-.61,1.85,1.85,0,0,0,.22-.88,1.59,1.59,0,0,0-.33-1A1.54,1.54,0,0,0,16.93,46.48Z"
                fill="none"
            />
            <path d="M25.22,48.74h9.05a.75.75,0,0,0,0-1.5H25.22a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M25.22,45.6h5.16a.75.75,0,1,0,0-1.5H25.22a.75.75,0,1,0,0,1.5Z" fill="none" />
        </svg>
    ),
    key: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round">
            <circle cx="12" cy="16" r="1" />
            <rect x="3" y="10" width="18" height="12" rx="2" />
            <path d="M7 10V7a5 5 0 0 1 10 0v3" />
        </svg>
    ),
    list: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M3 5h.01" />
            <path d="M3 12h.01" />
            <path d="M3 19h.01" />
            <path d="M8 5h13" />
            <path d="M8 12h13" />
            <path d="M8 19h13" />
        </svg>
    ),
    loading: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41m-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9" />
            <path
                fillRule="evenodd"
                d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5 5 0 0 0 8 3M3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9z"
            />
        </svg>
    ),
    localidades: (props) => (
        <svg
            {...props}
            className={props.className}
            viewBox="0 0 61.19 61.19"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M22.8,47.85c1.75,2.66,3.57,5.19,5.42,7.54a3,3,0,0,0,2.34,1.25h0a3.08,3.08,0,0,0,2.35-1.21c.13-.16.26-.31.38-.47A109.41,109.41,0,0,0,41,43.63a57.07,57.07,0,0,0,6.25-13.85c1.8-6.49.95-12.41-2.53-17.57a17.16,17.16,0,0,0-11-7.37A16.41,16.41,0,0,0,21.24,7.45C16.16,10.91,13.39,16,13,22.64a26.37,26.37,0,0,0,1.65,9.5A72.19,72.19,0,0,0,22.8,47.85ZM22.08,8.68A15,15,0,0,1,30.58,6a15.25,15.25,0,0,1,2.84.27A15.67,15.67,0,0,1,43.49,13c3.28,4.86,4,10.2,2.33,16.34a55.61,55.61,0,0,1-6.09,13.49A108,108,0,0,1,32.13,54c-.11.15-.23.29-.35.43a1.57,1.57,0,0,1-1.19.67h0a1.55,1.55,0,0,1-1.18-.68c-1.83-2.31-3.62-4.81-5.34-7.43a70.41,70.41,0,0,1-8-15.39A24.3,24.3,0,0,1,14.5,22.7C14.86,16.59,17.41,11.87,22.08,8.68Z"
                fill="none"
            />
            <path
                d="M30.6,31.73h0a9.55,9.55,0,0,0,0-19.1h0a9.55,9.55,0,1,0,0,19.1ZM24.88,16.46a8,8,0,0,1,5.74-2.33h0a8.05,8.05,0,0,1,0,16.1h0a8.09,8.09,0,0,1-5.73-13.77Z"
                fill="none"
            />
        </svg>
    ),
    log_in: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="m10 17 5-5-5-5" />
            <path d="M15 12H3" />
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        </svg>
    ),
    log_out: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="m16 17 5-5-5-5" />
            <path d="M21 12H9" />
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        </svg>
    ),
    lugar_atencion: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M56.29,28.06h-.2V14a2,2,0,0,0-2-2H48.73a2,2,0,0,0-2,2V28.06h-8.4V26.38h4.36a1.92,1.92,0,0,0,1.92-1.92V15.81a1.92,1.92,0,0,0-1.92-1.92H28.51a1.92,1.92,0,0,0-1.92,1.92v8.65a1.92,1.92,0,0,0,1.92,1.92h4.21v1.68H4.9a1.6,1.6,0,0,0-1.6,1.6v2.58a1.6,1.6,0,0,0,1.6,1.6h.61V50.55A2.65,2.65,0,0,0,8.16,53.2H53a2.65,2.65,0,0,0,2.65-2.65V33.84h.61a1.6,1.6,0,0,0,1.6-1.6V29.66A1.6,1.6,0,0,0,56.29,28.06ZM48.26,14a.47.47,0,0,1,.47-.47h5.39a.47.47,0,0,1,.47.47V28.06H48.26ZM28.51,24.88a.42.42,0,0,1-.42-.42V15.81a.42.42,0,0,1,.42-.42H42.72a.42.42,0,0,1,.42.42v8.65a.42.42,0,0,1-.42.42H38.36V22a2.61,2.61,0,0,0-2.6-2.61h-.44A2.61,2.61,0,0,0,32.72,22v2.89ZM34.22,22a1.11,1.11,0,0,1,1.1-1.11h.44A1.11,1.11,0,0,1,36.86,22v6.07H34.22Zm20,28.56A1.15,1.15,0,0,1,53,51.7H8.16A1.14,1.14,0,0,1,7,50.55V33.84H54.18Zm2.21-18.31a.1.1,0,0,1-.1.1H4.9a.09.09,0,0,1-.1-.1V29.66a.09.09,0,0,1,.1-.1H56.29a.1.1,0,0,1,.1.1Z"
                fill="none"
            />
            <path
                d="M15.76,22.87a10.37,10.37,0,0,0-7.19,2.89.75.75,0,1,0,1,1.08,8.85,8.85,0,0,1,4-2.19l1.62,1.6a2.66,2.66,0,0,0,1.87.77,2.6,2.6,0,0,0,1.85-.76l1.61-1.57a8.29,8.29,0,0,1,3.05,1.57.75.75,0,0,0,.94-1.17,9.9,9.9,0,0,0-6.24-2.22Zm2.12,2.32a1.15,1.15,0,0,1-1.61,0l-.81-.8.3,0h2.53l.41,0Z"
                fill="none"
            />
            <path
                d="M24.81,14.37a.75.75,0,0,0-.75-.75.78.78,0,0,0-.67.42A6.65,6.65,0,1,0,22,18.72h.77a2,2,0,0,0,2-2Zm-8,5.42a5.19,5.19,0,1,1,4.44-2.57H16.58a.75.75,0,1,0,0,1.5h3.31A5.16,5.16,0,0,1,16.77,19.79Zm6.14-2.6a6.69,6.69,0,0,0,.4-1.36v.87A.5.5,0,0,1,22.91,17.19Z"
                fill="none"
            />
        </svg>
    ),
    medico: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M48.14,36.17,48,36a15.13,15.13,0,0,0-2.46-1.78,2.77,2.77,0,0,0-.11-1,2.58,2.58,0,0,0-1.76-1.68l-4-1.12a1.81,1.81,0,0,0-2.28,1.51l0,.32h-9.5l0-.32A1.81,1.81,0,0,0,25.5,30.4l-4,1.12a2.58,2.58,0,0,0-1.76,1.68,2.7,2.7,0,0,0-.08,1.32,15.18,15.18,0,0,0-7.07,12.74v8.15a2.24,2.24,0,0,0,2.24,2.24h36a2.24,2.24,0,0,0,2.24-2.24V47.26A15.08,15.08,0,0,0,48.14,36.17Zm-.58,8.54a2,2,0,1,1-2.05,2A2.05,2.05,0,0,1,47.56,44.71ZM39,31.89a.34.34,0,0,1,.17-.05h.08l4,1.11a1.09,1.09,0,0,1,.75.71,1.11,1.11,0,0,1-.18,1l-2.14,2.79a2.06,2.06,0,0,0,.21,2.76l.67.64a.74.74,0,0,1,.13.9L36.14,53.23,38.85,32.1A.32.32,0,0,1,39,31.89Zm-1.85,1.84L34.27,56.08h0a.16.16,0,0,0,0,.07h-3.4a.16.16,0,0,0,0-.07L28,33.73Zm-16-.06a1.09,1.09,0,0,1,.75-.71l4-1.11H26a.38.38,0,0,1,.17.05.32.32,0,0,1,.13.21L29,53.23,22.49,41.78a.74.74,0,0,1,.13-.9l.67-.64a2.06,2.06,0,0,0,.21-2.76l-2.14-2.79A1.11,1.11,0,0,1,21.18,33.67ZM14.11,55.41V47.26a13.68,13.68,0,0,1,6.26-11.4l1.94,2.53a.57.57,0,0,1-.06.76l-.67.64a2.25,2.25,0,0,0-.39,2.73l7.74,13.63H14.85A.74.74,0,0,1,14.11,55.41Zm37.44,0a.74.74,0,0,1-.74.74H36.21L44,42.52a2.23,2.23,0,0,0-.4-2.73l-.66-.64a.57.57,0,0,1-.06-.76l2.11-2.75A14.2,14.2,0,0,1,46.81,37v6.29a3.54,3.54,0,1,0,1.5,0V38.51a13.52,13.52,0,0,1,3.24,8.75Z"
                fill="none"
            />
            <path
                d="M32.83,28.11A11.54,11.54,0,0,0,44.32,17.3s0-.06,0-.09,0,0,0,0c0-.2,0-.39,0-.59a11.52,11.52,0,0,0-22.9-1.79.71.71,0,0,0-.15.33.72.72,0,0,0,.05.36,10,10,0,0,0-.06,1.1A11.55,11.55,0,0,0,32.83,28.11Zm0-1.5a10,10,0,0,1-10-10c0-.16,0-.32,0-.48l1.23.18a7.65,7.65,0,0,0,6.46-2.16l1.31-1.31.1.5a6.24,6.24,0,0,0,3.69,4.54l1.84.78a1.1,1.1,0,0,0,.4.08,1,1,0,0,0,.94-1.36,8.14,8.14,0,0,0,3.4.65h.55A10,10,0,0,1,32.83,26.61Zm0-20.06a10,10,0,0,1,10,9.94h-.68A7.2,7.2,0,0,1,39,15.79l-1-.52a.84.84,0,0,0-1,.15.86.86,0,0,0-.21,1l.17.41-.75-.31A4.79,4.79,0,0,1,33.4,13l-.28-1.44a1,1,0,0,0-.68-.76,1,1,0,0,0-1,.25l-2,2a6.11,6.11,0,0,1-5.18,1.73L23,14.61A10,10,0,0,1,32.83,6.55Z"
                fill="none"
            />
            <path
                d="M22.61,47.54h-1v-1a1.17,1.17,0,0,0-1.18-1.17h-2a1.17,1.17,0,0,0-1.18,1.17v1h-1a1.18,1.18,0,0,0-1.18,1.18v2a1.18,1.18,0,0,0,1.18,1.18h1v1a1.18,1.18,0,0,0,1.18,1.18h2a1.18,1.18,0,0,0,1.18-1.18v-1h1a1.18,1.18,0,0,0,1.18-1.18v-2A1.18,1.18,0,0,0,22.61,47.54Zm-.32,2.83H20.11v2.18H18.78V50.37H16.6V49h2.18V46.87h1.33V49h2.18Z"
                fill="none"
            />
        </svg>
    ),
    medida: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M41.69,41.78V10.59a7.16,7.16,0,0,0-2.56-5.44c-3-2.71-7.81-3.71-12.27-2.54S19.5,6.92,19.5,10.47q0,15.68,0,31.36c0,3.48,2.62,6.45,6.92,7.8,0,1.78,0,3.55,0,5.33v.58a3,3,0,0,0,.21,1.29,4.22,4.22,0,0,0,3.95,2.23,4.44,4.44,0,0,0,.63,0c2.09-.24,3.56-1.57,3.56-3.25,0-2.05,0-4.09,0-6.14A11.24,11.24,0,0,0,38.15,48,7.5,7.5,0,0,0,41.69,41.78ZM34.2,48.23a1.13,1.13,0,0,0-.94,1.16c0,2.12,0,4.25,0,6.38,0,.89-.92,1.61-2.23,1.76a2.92,2.92,0,0,1-3-1.3,1.65,1.65,0,0,1-.09-.69V55q0-2.76,0-5.52a1.17,1.17,0,0,0-1-1.2c-3.68-1.1-6-3.56-6-6.4q0-15.67,0-31.36C21,7.61,23.51,5,27.24,4.06a13.09,13.09,0,0,1,3.39-.44,11.22,11.22,0,0,1,7.5,2.64,5.68,5.68,0,0,1,2.06,4.33V41.78a6,6,0,0,1-2.91,5A9.91,9.91,0,0,1,34.2,48.23Z"
                fill="none"
            />
            <path
                d="M31.43,48.51a5.18,5.18,0,0,1-1.62,0,1,1,0,0,0-.85.19,1,1,0,0,0-.32.82c0,.74,0,1.47,0,2.21V53.3c0,.7,0,1.4,0,2.09a1.94,1.94,0,0,0,1.94,1.91h0a1.91,1.91,0,0,0,1.93-1.91h0c0-1.07,0-2.14,0-3.22v-2.7a1,1,0,0,0-.3-.75A1,1,0,0,0,31.43,48.51ZM31,52.16c0,1.07,0,2.15,0,3.22a.42.42,0,0,1-.44.42h0a.44.44,0,0,1-.44-.43c0-.68,0-1.37,0-2.06V50.06a6.6,6.6,0,0,0,.89,0Z"
                fill="none"
            />
            <path
                d="M39.37,30.27v-19a5.87,5.87,0,0,0-.23-1.72,7.22,7.22,0,0,0-4.67-4.41,11.12,11.12,0,0,0-9.54.88,6,6,0,0,0-3.11,5.15q0,14.61,0,29.24a4.34,4.34,0,0,0,.06.71,6.1,6.1,0,0,0,2.55,4,10.41,10.41,0,0,0,6.14,1.91,11.42,11.42,0,0,0,1.84-.15c4.16-.69,7-3.31,7-6.53Zm-1.5,0V40.38c0,2.46-2.3,4.49-5.71,5a9.29,9.29,0,0,1-6.83-1.49,4.52,4.52,0,0,1-2-3,4,4,0,0,1,0-.5q0-14.62,0-29.24a4.54,4.54,0,0,1,2.43-3.89A8.88,8.88,0,0,1,30.54,6,10,10,0,0,1,34,6.58,5.74,5.74,0,0,1,37.7,10a4.22,4.22,0,0,1,.17,1.28v19Z"
                fill="none"
            />
            <path
                d="M30.32,7.78a.74.74,0,0,0-.75.75V44.08a.75.75,0,0,0,1.5,0V8.53A.75.75,0,0,0,30.32,7.78Z"
                fill="none"
            />
            <path d="M28.35,11.82H25.41a.75.75,0,0,0,0,1.5h2.94a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M26,16.27h1.76a.75.75,0,0,0,0-1.5H26a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M28.35,17.48H25.41a.75.75,0,0,0,0,1.5h2.94a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M26,21.92h1.76a.75.75,0,1,0,0-1.5H26a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M28.35,23H25.41a.75.75,0,0,0,0,1.5h2.94a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M28.35,28.53H25.41a.75.75,0,1,0,0,1.5h2.94a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M26,27.41h1.76a.75.75,0,0,0,0-1.5H26a.75.75,0,0,0,0,1.5Z" fill="none" />
        </svg>
    ),
    message_square_warning: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
            <path d="M12 15h.01" />
            <path d="M12 7v4" />
        </svg>
    ),
    motivo_rechazo: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M28.5,52.48a22.53,22.53,0,0,0,6.38-.92.75.75,0,0,0,.51-.93.76.76,0,0,0-.93-.51A21.17,21.17,0,1,1,49.67,29.8c0,.7,0,1.4-.1,2.08a.75.75,0,0,0,.67.82.73.73,0,0,0,.82-.67c.07-.74.11-1.48.11-2.23A22.68,22.68,0,1,0,28.5,52.48Z"
                fill="none"
            />
            <path
                d="M44.9,54.05A10.33,10.33,0,1,0,34.57,43.73,10.33,10.33,0,0,0,44.9,54.05Zm0-19.15a8.83,8.83,0,1,1-8.83,8.83A8.84,8.84,0,0,1,44.9,34.9Z"
                fill="none"
            />
            <path
                d="M39.38,46.51a1.16,1.16,0,0,0,.35.82l1.56,1.57a1.18,1.18,0,0,0,1.65,0l2-1.95,2,1.95a1.17,1.17,0,0,0,.82.34,1.21,1.21,0,0,0,.83-.34l1.56-1.57a1.17,1.17,0,0,0,0-1.65l-2-2,2-1.95a1.16,1.16,0,0,0,0-1.65L48.5,38.56a1.2,1.2,0,0,0-1.65,0l-2,1.95-2-1.95a1.16,1.16,0,0,0-1.65,0l-1.56,1.56a1.2,1.2,0,0,0-.35.83,1.16,1.16,0,0,0,.35.83l2,1.95-2,2A1.13,1.13,0,0,0,39.38,46.51Zm3.59-2a1.16,1.16,0,0,0,0-1.65L41,41l1.1-1.1,2,1.95a1.16,1.16,0,0,0,.82.35h0a1.16,1.16,0,0,0,.82-.35l2-1.95,1.1,1.1-2,1.95a1.16,1.16,0,0,0,0,1.65l2,2-1.1,1.1-2-2a1.18,1.18,0,0,0-1.65,0l-2,2L41,46.5Z"
                fill="none"
            />
            <path
                d="M39.37,33.66a.74.74,0,0,0,.75-.75V20.33l-4.41-4.41H20.4a1.28,1.28,0,0,0-1.28,1.28V42.41a1.28,1.28,0,0,0,1.28,1.28H32.91a.75.75,0,0,0,0-1.5H20.62V17.42h14v4h4V32.91A.75.75,0,0,0,39.37,33.66ZM36.15,18.48l1.41,1.41H36.15Z"
                fill="none"
            />
            <path
                d="M23.62,24.15a.75.75,0,0,0,.75.75H35.11a.75.75,0,0,0,0-1.5H24.37A.74.74,0,0,0,23.62,24.15Z"
                fill="none"
            />
            <path d="M37,33H22.52a.75.75,0,1,0,0,1.5H37A.75.75,0,0,0,37,33Z" fill="none" />
            <path
                d="M35.63,36.7a.76.76,0,0,0-.75-.75H22.52a.75.75,0,1,0,0,1.5H34.88A.75.75,0,0,0,35.63,36.7Z"
                fill="none"
            />
            <path
                d="M34.06,39.78a.75.75,0,0,0-.75-.75H22.52a.75.75,0,1,0,0,1.5H33.31A.76.76,0,0,0,34.06,39.78Z"
                fill="none"
            />
            <path
                d="M25.9,18.34H23.81a1.74,1.74,0,0,0-1.74,1.74v.2A1.74,1.74,0,0,0,23.81,22H25.9a1.74,1.74,0,0,0,1.74-1.73v-.2A1.74,1.74,0,0,0,25.9,18.34Zm.24,1.94a.23.23,0,0,1-.24.23H23.81a.23.23,0,0,1-.24-.23v-.2a.24.24,0,0,1,.24-.24H25.9a.24.24,0,0,1,.24.24Z"
                fill="none"
            />
            <path d="M37,29.74H22.52a.75.75,0,0,0,0,1.5H37a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M37,26.54H22.52a.75.75,0,0,0,0,1.5H37a.75.75,0,0,0,0-1.5Z" fill="none" />
        </svg>
    ),
    motivo_salidas: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M28.57,52.48A22.53,22.53,0,0,0,35,51.56a.75.75,0,1,0-.42-1.43,21.41,21.41,0,0,1-6,.85A21.18,21.18,0,1,1,49.74,29.8c0,.7,0,1.4-.1,2.08a.75.75,0,0,0,.67.82.74.74,0,0,0,.82-.67c.07-.74.11-1.48.11-2.23A22.67,22.67,0,1,0,28.57,52.48Z"
                fill="none"
            />
            <path
                d="M45,33.4A10.33,10.33,0,1,0,55.29,43.73,10.34,10.34,0,0,0,45,33.4Zm0,19.15a8.83,8.83,0,1,1,8.82-8.82A8.84,8.84,0,0,1,45,52.55Z"
                fill="none"
            />
            <path
                d="M45.55,39.29a.88.88,0,0,0-.48.79v1.29H39.78A1.59,1.59,0,0,0,38.19,43v2.93a1.59,1.59,0,0,0,1.59,1.59H45v1.28a.9.9,0,0,0,.48.79.86.86,0,0,0,.41.1.92.92,0,0,0,.52-.17l6.06-4.34a.88.88,0,0,0,.37-.72.87.87,0,0,0-.36-.72l-6-4.34A.9.9,0,0,0,45.55,39.29Zm1,2,4.36,3.14-4.41,3.15v-.7a.89.89,0,0,0-.88-.89H39.78a.09.09,0,0,1-.09-.09V43a.09.09,0,0,1,.09-.09h5.9a.89.89,0,0,0,.89-.89Z"
                fill="none"
            />
            <path
                d="M39.44,33.66a.74.74,0,0,0,.75-.75V20.33L40,20.11h0l-4.19-4.19H20.47a1.28,1.28,0,0,0-1.28,1.28V42.41a1.28,1.28,0,0,0,1.28,1.28H33a.75.75,0,0,0,0-1.5H20.69V17.42h14v4h4V32.91A.75.75,0,0,0,39.44,33.66ZM36.22,18.48l1.41,1.41H36.22Z"
                fill="none"
            />
            <path
                d="M23.69,24.15a.75.75,0,0,0,.75.75H35.18a.75.75,0,0,0,0-1.5H24.44A.74.74,0,0,0,23.69,24.15Z"
                fill="none"
            />
            <path
                d="M37.77,33.7A.74.74,0,0,0,37,33H22.59a.75.75,0,0,0,0,1.5H37A.75.75,0,0,0,37.77,33.7Z"
                fill="none"
            />
            <path
                d="M35.7,36.7A.76.76,0,0,0,35,36H22.59a.75.75,0,0,0,0,1.5H35A.75.75,0,0,0,35.7,36.7Z"
                fill="none"
            />
            <path d="M22.59,39a.75.75,0,0,0,0,1.5H33.38a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path
                d="M26,18.34H23.88a1.74,1.74,0,0,0-1.74,1.74v.19A1.74,1.74,0,0,0,23.88,22H26a1.74,1.74,0,0,0,1.74-1.74v-.19A1.74,1.74,0,0,0,26,18.34Zm.24,1.93a.24.24,0,0,1-.24.24H23.88a.24.24,0,0,1-.24-.24v-.19a.24.24,0,0,1,.24-.24H26a.24.24,0,0,1,.24.24Z"
                fill="none"
            />
            <path d="M37,29.74H22.59a.75.75,0,0,0,0,1.5H37a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M37,26.54H22.59a.75.75,0,1,0,0,1.5H37a.75.75,0,0,0,0-1.5Z" fill="none" />
        </svg>
    ),
    municipios: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M14.15,47.87H12.67v4.47a1.17,1.17,0,0,0,1.17,1.17H47.35a1.18,1.18,0,0,0,1.17-1.17V47.87H47V46.36a1.17,1.17,0,0,0-1.17-1.18H15.32a1.18,1.18,0,0,0-1.17,1.18Zm0,1.5h1.48V46.68H45.53v2.69H47V52H14.17Z"
                fill="none"
            />
            <path
                d="M17.65,29.62a1.11,1.11,0,0,0-1.11,1.11V43.32a1.11,1.11,0,0,0,1.11,1.11H20.8a1.11,1.11,0,0,0,1.11-1.11V30.73a1.11,1.11,0,0,0-1.11-1.11Zm2.76,13.31H18V31.12h2.37Z"
                fill="none"
            />
            <path
                d="M25.23,29.62a1.11,1.11,0,0,0-1.11,1.11V43.32a1.11,1.11,0,0,0,1.11,1.11h3.15a1.11,1.11,0,0,0,1.11-1.11V30.73a1.11,1.11,0,0,0-1.11-1.11ZM28,42.93H25.62V31.12H28Z"
                fill="none"
            />
            <path
                d="M32.81,29.62a1.11,1.11,0,0,0-1.11,1.11V43.32a1.11,1.11,0,0,0,1.11,1.11H36a1.11,1.11,0,0,0,1.11-1.11V30.73A1.11,1.11,0,0,0,36,29.62Zm2.76,13.31H33.2V31.12h2.37Z"
                fill="none"
            />
            <path
                d="M40.44,29.62a1.11,1.11,0,0,0-1.11,1.11V43.32a1.11,1.11,0,0,0,1.11,1.11h3.15a1.11,1.11,0,0,0,1.11-1.11V30.73a1.11,1.11,0,0,0-1.11-1.11ZM43.2,42.93H40.83V31.12H43.2Z"
                fill="none"
            />
            <path
                d="M35.56,12.68a1.1,1.1,0,0,0,1-.64L38,8.9a.83.83,0,0,0,0-.82l-.3-.4H30.35a1.2,1.2,0,0,0-1.2,1.2v6.26L15.41,22.83a2,2,0,0,0-1.05,1.78v2.58a1.34,1.34,0,0,0,1.34,1.34H45.59a1.34,1.34,0,0,0,1.34-1.34V24.61a2,2,0,0,0-1-1.78L32.24,15.18v-2.5Zm9.59,11.46a.54.54,0,0,1,.28.47V27H15.86V24.61a.54.54,0,0,1,.28-.47L30.65,16V9.18h5.6l-.94,2H31.79a1.06,1.06,0,0,0-1.05,1.05v3.83Z"
                fill="none"
            />
        </svg>
    ),
    notebook_pen: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
            <path d="M2 6h4" />
            <path d="M2 10h4" />
            <path d="M2 14h4" />
            <path d="M2 18h4" />
            <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
        </svg>
    ),
    ocupaciones: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M40.47,51.59a3.38,3.38,0,0,1-2.14.75h-27a3.41,3.41,0,0,1-3.41-3.41V47.79A15.7,15.7,0,0,1,23.55,32.1a.75.75,0,1,0,0-1.5A17.21,17.21,0,0,0,6.37,47.79v1.14a4.91,4.91,0,0,0,4.91,4.91H38.33a4.92,4.92,0,0,0,3.08-1.08.76.76,0,0,0,.11-1.06A.75.75,0,0,0,40.47,51.59Z"
                fill="none"
            />
            <path
                d="M14.26,17.89A10.55,10.55,0,1,0,24.8,7.34,10.55,10.55,0,0,0,14.26,17.89Zm19.59,0a9,9,0,1,1-9-9A9.06,9.06,0,0,1,33.85,17.89Z"
                fill="none"
            />
            <path
                d="M52.54,31.39H44.15V29.74a2.07,2.07,0,0,0-2.07-2.07H36.79a2.07,2.07,0,0,0-2.07,2.07v1.65H26.33a2.28,2.28,0,0,0-2.28,2.27V47.94a2.28,2.28,0,0,0,2.28,2.28H52.54a2.28,2.28,0,0,0,2.28-2.28V33.66A2.28,2.28,0,0,0,52.54,31.39ZM36.22,29.74a.58.58,0,0,1,.57-.57h5.29a.57.57,0,0,1,.57.57v1.65H36.22Zm-9.89,3.15H52.54a.78.78,0,0,1,.78.77v3.77H50.08V35.82a1.25,1.25,0,0,0-1.24-1.25H46.17a1.25,1.25,0,0,0-1.24,1.25v1.62h-11V35.82a1.25,1.25,0,0,0-1.24-1.25H30a1.25,1.25,0,0,0-1.24,1.25v1.61H25.55V33.66A.78.78,0,0,1,26.33,32.89Zm22.25,3.18v4H46.43v-4Zm-16.14,0v4H30.29v-4Zm20.1,12.65H26.33a.78.78,0,0,1-.78-.78v-9h3.24v1.38A1.25,1.25,0,0,0,30,41.55H32.7a1.25,1.25,0,0,0,1.24-1.24V38.93h11v1.39a1.25,1.25,0,0,0,1.24,1.24h2.67a1.25,1.25,0,0,0,1.24-1.24V38.93h3.24v9A.78.78,0,0,1,52.54,48.72Z"
                fill="none"
            />
        </svg>
    ),
    package_search: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M12 22V12" />
            <path d="M20.27 18.27 22 20" />
            <path d="M21 10.498V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.98-.559" />
            <path d="M3.29 7 12 12l8.71-5" />
            <path d="m7.5 4.27 8.997 5.148" />
            <circle cx="18.5" cy="16.5" r="2.5" />
        </svg>
    ),
    pais: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M45.05,29.74a1.27,1.27,0,0,0-1-.5H38.65a.75.75,0,0,0,0,1.5h5.28l12,15.43H5.25l12-15.43H22.4a.75.75,0,0,0,0-1.5H17.15a1.31,1.31,0,0,0-1,.5L3.81,45.58a1.3,1.3,0,0,0,1,2.09H56.36a1.3,1.3,0,0,0,1-2.09Z"
                fill="none"
            />
            <path
                d="M30.6,26.87h0a4.81,4.81,0,0,0,0-9.62h0a4.81,4.81,0,1,0,0,9.62ZM28.24,19.7a3.33,3.33,0,0,1,2.37-.95h0a3.31,3.31,0,1,1,0,6.62h0a3.34,3.34,0,0,1-2.36-5.67Z"
                fill="none"
            />
            <path
                d="M26.66,34.13c.8,1.22,1.65,2.4,2.52,3.51a1.84,1.84,0,0,0,1.4.73h0A1.82,1.82,0,0,0,32,37.63l.16-.2a48.68,48.68,0,0,0,3.58-5.27,26.62,26.62,0,0,0,2.93-6.48,9.82,9.82,0,0,0-1.23-8.45,8.34,8.34,0,0,0-5.35-3.57,8,8,0,0,0-6.05,1.27,9,9,0,0,0-4,7.33,12.75,12.75,0,0,0,.78,4.53A34.22,34.22,0,0,0,26.66,34.13Zm.23-18A6.59,6.59,0,0,1,30.59,15a6.39,6.39,0,0,1,1.23.11,6.86,6.86,0,0,1,4.39,2.94,8.22,8.22,0,0,1,1,7.2,24.88,24.88,0,0,1-2.77,6.13A49.44,49.44,0,0,1,31,36.52l-.15.19a.79.79,0,0,1-.24.16.37.37,0,0,1-.23-.16c-.84-1.07-1.67-2.22-2.44-3.41a31.64,31.64,0,0,1-3.65-7,10.89,10.89,0,0,1-.7-4A7.64,7.64,0,0,1,26.89,16.16Z"
                fill="none"
            />
        </svg>
    ),
    parasol: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M12.5 11.134 18.196 21" />
            <path d="M20.425 5.299a10 10 0 0 0-16.941 9.78c.183.563.843.774 1.355.478L20.16 6.711c.512-.296.66-.973.264-1.413" />
            <path d="M21 21H3" />
        </svg>
    ),
    parentesco: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M5.55,52.93A2.55,2.55,0,0,0,8.1,55.47H24.72a2.55,2.55,0,0,0,2.55-2.54V49.4a7.86,7.86,0,0,0-7.85-7.85h-6A7.86,7.86,0,0,0,5.55,49.4Zm1.5-3.53a6.36,6.36,0,0,1,6.35-6.35h6a6.36,6.36,0,0,1,6.35,6.35v3.53a1,1,0,0,1-1.05,1H8.1a1,1,0,0,1-1-1Z"
                fill="none"
            />
            <path
                d="M10.06,33.78a6.35,6.35,0,1,0,6.35-6.34A6.36,6.36,0,0,0,10.06,33.78Zm11.2,0a4.85,4.85,0,1,1-4.85-4.84A4.85,4.85,0,0,1,21.26,33.78Z"
                fill="none"
            />
            <path
                d="M25.46,14.64a.73.73,0,0,0,.45.16.75.75,0,0,0,.6-.3l2.15-2.84a.75.75,0,0,0-.15-1.05h0a1.2,1.2,0,0,0-.13-.21L26.15,8a.75.75,0,0,0-1.1,1l1.34,1.41H19a3.8,3.8,0,0,0-3.8,3.8V24a.75.75,0,0,0,1.5,0V14.26A2.3,2.3,0,0,1,19,12h7.54l-1.23,1.63A.75.75,0,0,0,25.46,14.64Z"
                fill="none"
            />
            <path
                d="M35.27,46.46a.75.75,0,0,0-1.05.15l-2.15,2.83a.75.75,0,0,0,.15,1.05h0a.71.71,0,0,0,.13.22l2.23,2.38a.78.78,0,0,0,.55.23.76.76,0,0,0,.51-.2.75.75,0,0,0,0-1.06l-1.33-1.42h7.38a3.8,3.8,0,0,0,3.8-3.8v-9.7a.75.75,0,0,0-1.5,0v9.7a2.3,2.3,0,0,1-2.3,2.3H34.18l1.23-1.63A.75.75,0,0,0,35.27,46.46Z"
                fill="none"
            />
            <path
                d="M55.63,27.68a7.86,7.86,0,0,0-7.85-7.85h-6a7.87,7.87,0,0,0-7.86,7.85V31.2a2.55,2.55,0,0,0,2.55,2.55H53.08a2.55,2.55,0,0,0,2.55-2.55Zm-1.5,3.52a1,1,0,0,1-1.05,1.05H36.46a1,1,0,0,1-1.05-1.05V27.68a6.35,6.35,0,0,1,6.36-6.35h6a6.35,6.35,0,0,1,6.35,6.35Z"
                fill="none"
            />
            <path
                d="M51.12,12.06a6.35,6.35,0,1,0-6.35,6.35A6.36,6.36,0,0,0,51.12,12.06Zm-11.19,0a4.85,4.85,0,1,1,4.84,4.85A4.85,4.85,0,0,1,39.93,12.06Z"
                fill="none"
            />
        </svg>
    ),
    pencil: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />
        </svg>
    ),
    person: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
        </svg>
    ),
    person_check: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            className={props.className}
            viewBox="0 0 16 16">
            <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m1.679-4.493-1.335 2.226a.75.75 0 0 1-1.174.144l-.774-.773a.5.5 0 0 1 .708-.708l.547.548 1.17-1.951a.5.5 0 1 1 .858.514M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />
            <path d="M8.256 14a4.5 4.5 0 0 1-.229-1.004H3c.001-.246.154-.986.832-1.664C4.484 10.68 5.711 10 8 10q.39 0 .74.025c.226-.341.496-.65.804-.918Q8.844 9.002 8 9c-5 0-6 3-6 4s1 1 1 1z" />
        </svg>
    ),
    prescription2: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M7 6h2v2h2v2H9v2H7v-2H5V8h2z" />
            <path d="M2 1a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1v10.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 14.5V4a1 1 0 0 1-1-1zm2 3v10.5a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V4zM3 3h10V1H3z" />
        </svg>
    ),
    printer: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            className={props.className}
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M2.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" />
            <path d="M5 1a2 2 0 0 0-2 2v2H2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1V3a2 2 0 0 0-2-2zM4 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2H4zm1 5a2 2 0 0 0-2 2v1H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v-1a2 2 0 0 0-2-2zm7 2v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1" />
        </svg>
    ),
    printer_blood: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            className={props.className}
            fill="currentColor"
            viewBox="0 0 16 16">
            {/* Impresora */}
            <path d="M2.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" />
            <path d="M5 1a2 2 0 0 0-2 2v2H2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1V3a2 2 0 0 0-2-2zM4 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2H4zm1 5a2 2 0 0 0-2 2v1H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v-1a2 2 0 0 0-2-2zm7 2v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1" />

            {/* Badge de sangre */}
            <g transform="translate(12.5 12.5)">
                {/* Sin fill explícito: hereda del <svg {...props}> raíz, igual que printer_person */}
                <circle cx="0" cy="0" r="6" />

                {/* Gota de sangre blanca sólida */}
                <g transform="translate(-4.0 -4.0) scale(1.50)" fill="white">
                    <path d="M2.8.2C2.35.95 1.1 2.2 1.1 3.35a1.7 1.7 0 0 0 3.4 0C4.5 2.2 3.25.95 2.8.2" />
                </g>
            </g>
        </svg>
    ),
    printer_person: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            {/* Impresora */}
            <path d="M2.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" />
            <path d="M5 1a2 2 0 0 0-2 2v2H2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1V3a2 2 0 0 0-2-2zM4 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2H4zm1 5a2 2 0 0 0-2 2v1H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v-1a2 2 0 0 0-2-2zm7 2v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1" />

            {/* Badge de usuario */}
            <g transform="translate(12.5 12.5)">
                {/* Sin fill explícito: hereda del <svg {...props}> raíz, igual que los paths de arriba */}
                <circle cx="0" cy="0" r="6" />

                {/* Persona blanca sólida (esta sí debe quedar fija en blanco) */}
                <g transform="translate(-4.0 -4.0) scale(1.50)" fill="white">
                    <circle cx="2.8" cy="1.8" r="1.8" />
                    <path d="M0 5.5a2.8 2.8 0 0 1 5.6 0z" />
                </g>
            </g>
        </svg>
    ),
    procedencia: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M44.17,31a9.76,9.76,0,0,0-13.8,13.8,9.74,9.74,0,0,0,12.81.86l5.74,5.74c.3.31,1,.14,1.48-.37s.67-1.17.36-1.48L45,43.81A9.73,9.73,0,0,0,44.17,31ZM31.43,43.74a8.26,8.26,0,1,1,5.84,2.42A8.26,8.26,0,0,1,31.43,43.74Z"
                fill="none"
            />
            <path
                d="M9.52,23.77A22.76,22.76,0,0,0,10.94,32a62.25,62.25,0,0,0,7,13.5c1.48,2.26,3.05,4.44,4.65,6.47A2.73,2.73,0,0,0,24.69,53h0A2.73,2.73,0,0,0,26.81,52l.33-.4c1-1.28,1.93-2.58,2.82-3.85a.75.75,0,1,0-1.22-.86c-.88,1.25-1.82,2.53-2.8,3.8l-.29.36a1.26,1.26,0,0,1-.94.54h0a1.26,1.26,0,0,1-.92-.55c-1.58-2-3.12-4.13-4.58-6.37a60.06,60.06,0,0,1-6.84-13.16A21,21,0,0,1,11,23.83c.31-5.2,2.48-9.22,6.46-11.93a12.69,12.69,0,0,1,9.64-2,13.33,13.33,0,0,1,8.57,5.73,15.46,15.46,0,0,1,2.68,9.92.75.75,0,0,0,1.5.1,16.91,16.91,0,0,0-2.94-10.86A14.87,14.87,0,0,0,27.4,8.4a14.26,14.26,0,0,0-10.77,2.26C12.25,13.65,9.86,18.05,9.52,23.77Z"
                fill="none"
            />
            <path
                d="M33,23.38a8.21,8.21,0,0,0-8.27-8.29h0a8.3,8.3,0,1,0,0,16.59h0A8.26,8.26,0,0,0,33,23.38Zm-8.28,6.8h0a6.8,6.8,0,1,1,0-13.59h0a6.8,6.8,0,0,1,0,13.59Z"
                fill="none"
            />
        </svg>
    ),
    puesto: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M56.15,40.73V12.37A3.12,3.12,0,0,0,53,9.25H8.16A3.13,3.13,0,0,0,5,12.37V40.73a3.13,3.13,0,0,0,3.13,3.12H25.6v2.88H22a4.06,4.06,0,0,0-4.06,4.06v1.15H43.28V50.79a4.06,4.06,0,0,0-4.05-4.06H35.59V43.85H53A3.12,3.12,0,0,0,56.15,40.73Zm-16.92,7.5a2.56,2.56,0,0,1,2.53,2.21H19.43A2.56,2.56,0,0,1,22,48.23H39.23Zm-5.14-1.5h-7V43.85h7Zm20.56-6A1.63,1.63,0,0,1,53,42.35H8.16a1.63,1.63,0,0,1-1.63-1.62V12.37a1.63,1.63,0,0,1,1.63-1.62H53a1.63,1.63,0,0,1,1.62,1.62Z"
                fill="none"
            />
            <path
                d="M50.32,12.31H10.87a2.25,2.25,0,0,0-2.25,2.24v24a2.25,2.25,0,0,0,2.25,2.25H50.32a2.25,2.25,0,0,0,2.25-2.25v-24A2.25,2.25,0,0,0,50.32,12.31Zm.75,26.24a.76.76,0,0,1-.75.75H10.87a.75.75,0,0,1-.75-.75v-24a.74.74,0,0,1,.75-.74H50.32a.75.75,0,0,1,.75.74Z"
                fill="none"
            />
            <path
                d="M23,26.29H21.1a7.34,7.34,0,0,0-7.33,7.33v1A2.42,2.42,0,0,0,16.18,37h11.7a2.43,2.43,0,0,0,2.42-2.42v-1A7.34,7.34,0,0,0,23,26.29Zm5.84,8.32a.92.92,0,0,1-.92.92H16.18a.92.92,0,0,1-.91-.92v-1a5.84,5.84,0,0,1,5.83-5.83H23a5.84,5.84,0,0,1,5.84,5.83Z"
                fill="none"
            />
            <path
                d="M22,25.62a4.91,4.91,0,1,0-4.91-4.91A4.91,4.91,0,0,0,22,25.62Zm0-8.32a3.41,3.41,0,1,1-3.41,3.41A3.41,3.41,0,0,1,22,17.3Z"
                fill="none"
            />
            <path
                d="M34.33,25.62H45.58a1.84,1.84,0,0,0,1.84-1.84V17.63a1.83,1.83,0,0,0-1.84-1.83H34.33a1.83,1.83,0,0,0-1.83,1.83v6.15A1.83,1.83,0,0,0,34.33,25.62Zm-.33-8a.33.33,0,0,1,.33-.33H45.58a.34.34,0,0,1,.34.33v6.15a.34.34,0,0,1-.34.34H34.33a.34.34,0,0,1-.33-.34Z"
                fill="none"
            />
            <path d="M33.25,30.18H46.67a.75.75,0,0,0,0-1.5H33.25a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M33.25,33.57H46.67a.75.75,0,0,0,0-1.5H33.25a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M46.71,35.15H33.29a.75.75,0,0,0,0,1.5H46.71a.75.75,0,0,0,0-1.5Z" fill="none" />
        </svg>
    ),
    refresh: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
            />
            <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
        </svg>
    ),
    religiones: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M34.36,5.4H26.82a2.14,2.14,0,0,0-2.13,2.13v8.05H14.29a2.12,2.12,0,0,0-2.12,2.12v7.55a2.12,2.12,0,0,0,2.12,2.12h10.4V53.76a2.14,2.14,0,0,0,2.13,2.13h7.54a2.13,2.13,0,0,0,2.13-2.13V27.37h10.4A2.13,2.13,0,0,0,49,25.25V17.7a2.13,2.13,0,0,0-2.13-2.12H36.49v-8A2.13,2.13,0,0,0,34.36,5.4ZM46.89,17.08a.63.63,0,0,1,.63.62v7.55a.63.63,0,0,1-.63.62H35V53.76a.63.63,0,0,1-.63.63H26.82a.63.63,0,0,1-.63-.63V25.87H14.29a.62.62,0,0,1-.62-.62V17.7a.62.62,0,0,1,.62-.62h11.9V7.53a.63.63,0,0,1,.63-.63h7.54a.63.63,0,0,1,.63.63v9.55Z"
                fill="none"
            />
            <path
                d="M31.31,10a.75.75,0,0,0-1.5,0V21h-14a.75.75,0,0,0,0,1.5h14V50.15a.75.75,0,0,0,1.5,0V22.49h14a.75.75,0,0,0,0-1.5h-14Z"
                fill="none"
            />
        </svg>
    ),
    ruler: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
            <path d="m14.5 12.5 2-2" />
            <path d="m11.5 9.5 2-2" />
            <path d="m8.5 6.5 2-2" />
            <path d="m17.5 15.5 2-2" />
        </svg>
    ),
    search: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
        </svg>
    ),
    search_check: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="m8 11 2 2 4-4" />
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
        </svg>
    ),
    seccion: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M7.85,43.17l19.83,8.26h0a.77.77,0,0,0,.29.05.75.75,0,0,0,.26-.05l.07,0a.91.91,0,0,0,.16-.11l.06,0a.69.69,0,0,0,.13-.2v0h0a.58.58,0,0,0,0-.14.66.66,0,0,0,0-.15h0V29.23H47.35a.75.75,0,0,0,.75-.75V13.8L28.26,5.53h0L28,5.41l-.29.12h0L7.85,13.8Zm19.37,6.45L9.35,42.17V29.23H27.22ZM46.6,27.73H28.72V7.35L46.6,14.8ZM27.22,7.35V27.73H9.35V14.8Z"
                fill="none"
            />
            <path
                d="M53.34,46.7V33.49A1.34,1.34,0,0,0,52,32.15H32.46v22.4a1.16,1.16,0,0,0,.52,1,1.2,1.2,0,0,0,.64.19,1.12,1.12,0,0,0,.44-.09l18.46-7.69A1.33,1.33,0,0,0,53.34,46.7Zm-1.5-.11L34,54V33.65H51.84Z"
                fill="none"
            />
        </svg>
    ),
    send: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
            <path d="m21.854 2.147-10.94 10.939" />
        </svg>
    ),
    sexo: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M21.17,48.91a1,1,0,0,0,0,2h4.72v4.94a1,1,0,1,0,2,0V50.91H32.6a1,1,0,0,0,0-2H27.89V38.46a13.39,13.39,0,0,0,11.34-8l.09-.19c.11-.26.2-.53.29-.8s.12-.32.17-.48.09-.37.14-.55.13-.51.19-.77l0-.22A13.45,13.45,0,0,0,40.36,25a13.72,13.72,0,0,0-.55-3.82h0c-.11-.37-.24-.73-.38-1.09l-.06-.17c-.13-.31-.28-.62-.43-.93,0-.09-.09-.19-.14-.28-.15-.28-.32-.56-.49-.83-.06-.1-.12-.21-.19-.31-.2-.3-.42-.59-.64-.88l-.14-.19-.24-.27,8.57-8.56.12,3.82a1,1,0,0,0,1,1h0a1,1,0,0,0,1-1L47.59,5.3a1,1,0,0,0-1-1h0l-.21,0a1.06,1.06,0,0,0-.31,0h-5.4a1,1,0,0,0,0,2h3.53l-8.49,8.5a14.26,14.26,0,0,0-1.31-1l-.12-.07a11.27,11.27,0,0,0-1-.61l-.13-.06a13.37,13.37,0,0,0-12.44,0l-.14.07c-.34.18-.66.38-1,.59l-.14.09a13.49,13.49,0,0,0-3,2.68c-.07.09-.13.19-.2.27-.2.26-.4.52-.58.8-.08.12-.15.25-.23.38s-.31.5-.45.76c-.06.11-.11.23-.17.35-.14.28-.28.57-.4.86l-.09.24c-.13.34-.25.67-.36,1a.29.29,0,0,1,0,.09A13.65,13.65,0,0,0,13.41,25a13.15,13.15,0,0,0,.21,2.28c0,.11,0,.23.05.34s.11.46.17.69.1.42.16.63.1.28.15.42a8.82,8.82,0,0,0,.31.86l.06.13a13.52,13.52,0,0,0,2.84,4.19,13.38,13.38,0,0,0,8.53,3.9V48.91ZM16.31,29.48c-.11-.26-.2-.54-.29-.81a2.49,2.49,0,0,1-.11-.29c-.06-.19-.1-.4-.15-.6s-.09-.34-.13-.52l-.06-.39a11.66,11.66,0,0,1,.3-5.05.64.64,0,0,0,0-.07c.09-.3.2-.59.31-.88a1.46,1.46,0,0,1,.07-.19c.1-.26.23-.51.36-.77,0-.08.07-.17.12-.25.13-.25.27-.48.42-.71s.1-.18.16-.27c.17-.26.36-.52.56-.77a1.13,1.13,0,0,0,.1-.13,10.61,10.61,0,0,1,.78-.86,11.48,11.48,0,0,1,16.23,0c.28.28.54.56.79.86l0,.06c.22.28.43.56.62.85,0,.07.08.14.13.2.16.26.31.51.45.77l.09.2a8.93,8.93,0,0,1,.39.83.56.56,0,0,1,0,.12A11.53,11.53,0,0,1,38.19,27c0,.09,0,.18,0,.27s-.09.4-.14.6-.08.35-.14.52-.08.24-.12.36-.17.5-.27.74l0,.1a11.47,11.47,0,0,1-21.09-.06Z"
                fill="none"
            />
        </svg>
    ),
    soap_dispenser_droplet: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M10.5 2v4" />
            <path d="M14 2H7a2 2 0 0 0-2 2" />
            <path d="M19.29 14.76A6.67 6.67 0 0 1 17 11a6.6 6.6 0 0 1-2.29 3.76c-1.15.92-1.71 2.04-1.71 3.19 0 2.22 1.8 4.05 4 4.05s4-1.83 4-4.05c0-1.16-.57-2.26-1.71-3.19" />
            <path d="M9.607 21H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h7V7a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
        </svg>
    ),
    shield_check: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    ),
    shield_question_mark: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
        </svg>
    ),
    shield_x: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m14.5 9.5-5 5" />
            <path d="m9.5 9.5 5 5" />
        </svg>
    ),
    tipo_donaciones: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M53.64,38.15h-.32c-.86,0-7.91,2.18-14,4.11a3.2,3.2,0,0,0-.34-.63,4.57,4.57,0,0,0-1.61-1.39c-.71-.35-10.61-4.56-13.18-5.47a15.63,15.63,0,0,0-6.7-.86h-.26a52.19,52.19,0,0,0-6.64.78A2.65,2.65,0,0,0,8,32.16H5.45a1,1,0,0,0-1,1V49.39a1,1,0,0,0,1,1H8a2.67,2.67,0,0,0,2.66-2.66v0c1.77-.1,4.92-.24,5.84-.13s5.64,2,9.16,3.31c1.95.75,3.74,1.44,4.81,1.82a11.14,11.14,0,0,0,3.75.69,9.69,9.69,0,0,0,2.91-.46c1.14-.33,16.74-8.14,17.56-8.6s2.88-1.63,1.79-4.21C55.59,38.14,54.36,38.13,53.64,38.15ZM8,48.91h-2V33.66H8a1.16,1.16,0,0,1,1.16,1.16V47.75A1.16,1.16,0,0,1,8,48.91ZM53.9,43c-1.37.78-16.29,8.16-17.29,8.49a8.46,8.46,0,0,1-5.69-.22c-1.06-.38-2.83-1.06-4.77-1.81a92.26,92.26,0,0,0-9.52-3.4c-.3,0-.76,0-1.31,0-1.48,0-3.58.11-4.71.17v-10a52.05,52.05,0,0,1,6.65-.8h.26a14.38,14.38,0,0,1,6.17.77c2.54.91,12.31,5,13,5.41a3,3,0,0,1,1,.89A1.36,1.36,0,0,1,37.83,44c-.54,1.09-2.47.5-4.11-.14-1.26-.5-7.56-2.44-7.82-2.52a.75.75,0,0,0-.45,1.43c.07,0,6.51,2,7.75,2.49s4.75,1.86,6-.59a3,3,0,0,0,.3-.89c5.1-1.61,13-4.06,13.77-4.13a2.74,2.74,0,0,0,.41,0c.59,0,.94,0,1.4,1.06S55.19,42.29,53.9,43Z"
                fill="none"
            />
            <path
                d="M29.13,21a9.53,9.53,0,1,0,16.42,0l-8.21-14ZM43,31.53a8,8,0,0,1-12.6-9.75L37.34,10l6.92,11.76A8,8,0,0,1,43,31.53Z"
                fill="none"
            />
            <path
                d="M37.07,31.09a.75.75,0,0,0,.74.66h.1c.17,0,4.3-.59,5.94-4.12a.76.76,0,0,0-.37-1,.75.75,0,0,0-1,.37c-1.29,2.77-4.74,3.26-4.78,3.26A.74.74,0,0,0,37.07,31.09Z"
                fill="none"
            />
        </svg>
    ),
    tipo_extracciones: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M42.53,32.24a.75.75,0,0,0-.37,1,16.07,16.07,0,0,1-3.26,18A16,16,0,0,1,13.78,31.74L27.58,8.27l7.3,12.41a.75.75,0,0,0,1.29-.76L27.58,5.31,12.49,31a17.51,17.51,0,1,0,31,1.63A.77.77,0,0,0,42.53,32.24Z"
                fill="none"
            />
            <path
                d="M49.86,6,44.74,4a2,2,0,0,0-2.57,1.12l-.27.67a2,2,0,0,0,0,1.52A2,2,0,0,0,43,8.31l2,.79a2.13,2.13,0,0,0-.23.42l-2,5L38.93,13a1.77,1.77,0,0,0-2.31,1L36,15.74h0a1.78,1.78,0,0,0,1,2.31l1.31.52L29.8,40.12h0a1.89,1.89,0,0,0,1.06,2.44l.83.33-1.86,4.74a.74.74,0,0,0,.42,1,.86.86,0,0,0,.27,0,.74.74,0,0,0,.7-.48l1.87-4.74.82.32a1.84,1.84,0,0,0,.69.13,1.81,1.81,0,0,0,.75-.16,1.87,1.87,0,0,0,1-1l2.45-6.24h0l1.41-3.59h0l4.61-11.73,1.3.51a1.71,1.71,0,0,0,.65.13,1.8,1.8,0,0,0,1.67-1.13l.67-1.71a1.8,1.8,0,0,0-1-2.31L44.21,15.1l2-5a.49.49,0,0,1,.25-.26.48.48,0,0,1,.37,0l.12,0h0l1.21.47A2,2,0,0,0,50.71,9.2L51,8.53A2,2,0,0,0,51,7,2,2,0,0,0,49.86,6ZM41.69,25l-1.88-.73a.75.75,0,1,0-.55,1.39l1.88.74-.68,1.74-1.88-.74A.75.75,0,0,0,38,28.8l1.88.73-.82,2.1-1.88-.74a.75.75,0,0,0-.55,1.4l1.88.73-.86,2.2-1.88-.74a.75.75,0,0,0-1,.42.73.73,0,0,0,.42,1l1.88.74L35,42.15a.34.34,0,0,1-.2.21.4.4,0,0,1-.29,0l-3.05-1.19a.39.39,0,0,1-.21-.5h0L39.39,19.8l3.76,1.48Zm6-6.61L47,20.1a.29.29,0,0,1-.37.16l-9.16-3.6a.29.29,0,0,1-.16-.15.27.27,0,0,1,0-.22L38,14.58a.3.3,0,0,1,.15-.15.27.27,0,0,1,.22,0L47.55,18A.29.29,0,0,1,47.71,18.39ZM49.58,8l-.26.67a.5.5,0,0,1-.63.28L47.36,8.4h0L43.57,6.91a.43.43,0,0,1-.26-.25.44.44,0,0,1,0-.37l.26-.67a.5.5,0,0,1,.63-.28l5.12,2A.47.47,0,0,1,49.58,8Z"
                fill="none"
            />
            <path
                d="M25.11,17,18.88,27.72a.76.76,0,0,0,.28,1,.74.74,0,0,0,.37.1.76.76,0,0,0,.65-.38l6.23-10.75a.75.75,0,0,0-.27-1A.76.76,0,0,0,25.11,17Z"
                fill="none"
            />
            <path
                d="M17.23,30.33A8.51,8.51,0,0,0,16,34a.75.75,0,0,0,1.5,0,7.21,7.21,0,0,1,1-2.87.76.76,0,0,0-.25-1A.75.75,0,0,0,17.23,30.33Z"
                fill="none"
            />
        </svg>
    ),
    tipo_transporte: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="M10 10H6" />
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" />
            <path d="M8 8v4" />
            <path d="M9 18h6" />
            <circle cx="17" cy="18" r="2" />
            <circle cx="7" cy="18" r="2" />
        </svg>
    ),
    tipo_uso_terapeutico: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M6.11,47.55H8.49a2.66,2.66,0,0,0,2.66-2.63c1.73-.1,4.78-.23,5.67-.13s5.69,2,8.92,3.23c1.9.73,3.64,1.39,4.68,1.76a10.8,10.8,0,0,0,3.66.68A9.38,9.38,0,0,0,36.92,50c1.11-.33,16.3-7.93,17.1-8.38s2.82-1.59,1.75-4.12c-.83-1.94-2-1.93-2.73-1.93h-.32c-.84,0-7.69,2.11-13.62,4a3.09,3.09,0,0,0-.32-.59,4.37,4.37,0,0,0-1.58-1.36c-.69-.35-10.33-4.44-12.84-5.33a15,15,0,0,0-6.53-.84h-.24a49.79,49.79,0,0,0-6.46.76,2.65,2.65,0,0,0-2.64-2.45H6.11a1,1,0,0,0-1,1V46.54A1,1,0,0,0,6.11,47.55Zm11.5-14.61h.25a13.8,13.8,0,0,1,6,.75c2.48.88,12,4.92,12.67,5.26a2.89,2.89,0,0,1,1,.87,1.33,1.33,0,0,1,.09,1.46c-.53,1-2.39.47-4-.15-1.23-.48-7.36-2.38-7.63-2.46a.75.75,0,0,0-.44,1.44c.07,0,6.34,2,7.55,2.42S37.77,44.35,39,42a3.3,3.3,0,0,0,.29-.87c5-1.57,12.65-3.94,13.38-4h.41c.58,0,.9,0,1.34,1s.13,1.52-1.11,2.22-15.85,8-16.84,8.27a8.23,8.23,0,0,1-5.52-.22c-1-.37-2.75-1-4.64-1.75A88.55,88.55,0,0,0,17,43.3c-.3,0-.76,0-1.3,0-1.43,0-3.43.1-4.55.16V33.72A50.15,50.15,0,0,1,17.61,32.94Zm-11-1.69H8.49A1.16,1.16,0,0,1,9.65,32.4V44.89a1.16,1.16,0,0,1-1.16,1.16H6.6Z"
                fill="none"
            />
            <path
                d="M38.78,20.62H30.84a4.22,4.22,0,0,0-4.22,4.22V26a4.23,4.23,0,0,0,4.22,4.23h7.94A4.24,4.24,0,0,0,43,26V24.84A4.23,4.23,0,0,0,38.78,20.62ZM28.12,26V24.84a2.72,2.72,0,0,1,2.72-2.72h3.22v6.56H30.84A2.72,2.72,0,0,1,28.12,26ZM41.5,26a2.72,2.72,0,0,1-2.72,2.73H35.56V22.12h3.22a2.72,2.72,0,0,1,2.72,2.72Z"
                fill="none"
            />
            <path
                d="M44.49,17.76a2.55,2.55,0,0,0,1.36-1.45l.21-.56a2.61,2.61,0,0,0-1.51-3.36l-4-1.5a2.62,2.62,0,0,0-3.36,1.52L37,13a2.59,2.59,0,0,0,1.52,3.35l4,1.5a2.55,2.55,0,0,0,.93.17A2.52,2.52,0,0,0,44.49,17.76ZM38.42,13.5l.21-.56a1.11,1.11,0,0,1,1-.72,1.09,1.09,0,0,1,.39.08l1.28.48-1,2.63-1.28-.49A1.09,1.09,0,0,1,38.42,13.5Zm3.32,2.44,1-2.63L44,13.8a1.06,1.06,0,0,1,.61.58,1,1,0,0,1,0,.84l-.21.56a1.1,1.1,0,0,1-.58.62,1.07,1.07,0,0,1-.84,0Z"
                fill="none"
            />
            <path
                d="M45.71,27.85a3.11,3.11,0,0,0,0,4.38l.54.53a3.07,3.07,0,0,0,2.18.9,3.12,3.12,0,0,0,2.2-.9L54.41,29a3.1,3.1,0,0,0,0-4.38l-.53-.53a3.1,3.1,0,0,0-4.38,0Zm3.85,3.85a1.59,1.59,0,0,1-2.25,0l-.54-.53a1.61,1.61,0,0,1,0-2.26l1.37-1.37,2.79,2.79Zm2.13-7a1.6,1.6,0,0,1,1.13.47l.53.53a1.59,1.59,0,0,1,0,2.26L52,29.27,49.2,26.48l1.36-1.36A1.62,1.62,0,0,1,51.69,24.65Z"
                fill="none"
            />
        </svg>
    ),
    trash: (props) => (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
            <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
        </svg>
    ),
    turno: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M20.453 8.911a9 9 0 00-6.696-5.738" />
            <path d="M21 22a4 4 0 00-8 0" />
            <path d="M3 12a4 4 0 017.963-.543" />
            <path d="M3.889 15.9a9 9 0 005.247 4.632" />
            <circle cx="17" cy="15" r="3" />
            <circle cx="7" cy="5" r="3" />
        </svg>
    ),
    ui_checks_grid: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M2 10h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1m9-9h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1m0 9a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1zm0-10a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zM2 9a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2zm7 2a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2zM0 2a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm5.354.854a.5.5 0 1 0-.708-.708L3 3.793l-.646-.647a.5.5 0 1 0-.708.708l1 1a.5.5 0 0 0 .708 0z" />
        </svg>
    ),
    unidad_medica: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M51.92,15.26H41.87V11.12a4.31,4.31,0,0,0-4.31-4.31H23.63a4.32,4.32,0,0,0-4.32,4.31v4.14h-10a4.06,4.06,0,0,0-4,4V52.9a1.47,1.47,0,0,0,1.48,1.47H54.5A1.47,1.47,0,0,0,56,52.9V19.31A4.05,4.05,0,0,0,51.92,15.26ZM19.31,52.88l-12.6,0V19.31a2.55,2.55,0,0,1,2.55-2.55h10Zm6.23,0V40.55a.41.41,0,0,1,.41-.42h3.89V52.87Zm5.8,0V40.13h3.89a.42.42,0,0,1,.42.42V52.87Zm9,0H37.15V40.55a1.92,1.92,0,0,0-1.92-1.92H26A1.92,1.92,0,0,0,24,40.55V52.87H20.81V11.12a2.81,2.81,0,0,1,2.82-2.81H37.56a2.81,2.81,0,0,1,2.81,2.81V52.87Zm14.1,0H41.87V16.76H51.92a2.55,2.55,0,0,1,2.55,2.55Z"
                fill="none"
            />
            <path
                d="M33.59,23.37v-2h2a1.44,1.44,0,0,0,1.43-1.43V16.77a1.44,1.44,0,0,0-1.43-1.43h-2v-2a1.43,1.43,0,0,0-1.43-1.43H29a1.44,1.44,0,0,0-1.43,1.43v2h-2a1.44,1.44,0,0,0-1.43,1.43v3.14a1.43,1.43,0,0,0,1.43,1.43h2v2A1.44,1.44,0,0,0,29,24.8h3.14A1.43,1.43,0,0,0,33.59,23.37Zm-1.5-.07h-3V19.84l-3.46.07-.07-3.07h3.53L29,13.38l3.07-.07v3.53h3.47l.07,3H32.09Z"
                fill="none"
            />
            <path
                d="M27.64,29.13H23.78A1.89,1.89,0,0,0,21.89,31v3.86a1.89,1.89,0,0,0,1.89,1.89h3.86a1.89,1.89,0,0,0,1.89-1.89V31A1.89,1.89,0,0,0,27.64,29.13ZM28,34.88a.4.4,0,0,1-.39.39H23.78a.4.4,0,0,1-.39-.39V31a.4.4,0,0,1,.39-.39h3.86A.4.4,0,0,1,28,31Z"
                fill="none"
            />
            <path
                d="M37.4,29.13H33.55A1.89,1.89,0,0,0,31.66,31v3.86a1.89,1.89,0,0,0,1.89,1.89H37.4a1.89,1.89,0,0,0,1.89-1.89V31A1.89,1.89,0,0,0,37.4,29.13Zm.39,5.75a.39.39,0,0,1-.39.39H33.55a.39.39,0,0,1-.39-.39V31a.39.39,0,0,1,.39-.39H37.4a.39.39,0,0,1,.39.39Z"
                fill="none"
            />
            <path
                d="M8.06,32V48.78a1.81,1.81,0,0,0,1.81,1.81H14a1.82,1.82,0,0,0,1.82-1.81V32A1.82,1.82,0,0,0,14,30.15H9.87A1.81,1.81,0,0,0,8.06,32Zm1.5,0a.31.31,0,0,1,.31-.31H14a.32.32,0,0,1,.32.31V48.78a.32.32,0,0,1-.32.31H9.87a.31.31,0,0,1-.31-.31Z"
                fill="none"
            />
            <path
                d="M51.27,30.15H47.13A1.81,1.81,0,0,0,45.32,32V48.78a1.81,1.81,0,0,0,1.81,1.81h4.14a1.82,1.82,0,0,0,1.82-1.81V32A1.82,1.82,0,0,0,51.27,30.15Zm.32,18.63a.31.31,0,0,1-.32.31H47.13a.31.31,0,0,1-.31-.31V32a.31.31,0,0,1,.31-.31h4.14a.31.31,0,0,1,.32.31Z"
                fill="none"
            />
        </svg>
    ),
    unidad_medida: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 61.19 61.19"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path
                d="M44.61,30.09a1.54,1.54,0,0,0-.4-.83L42.62,26a5.18,5.18,0,0,1-.51-2.25V13.64h.22a1.79,1.79,0,0,0,1.79-1.79v-1.5a1.79,1.79,0,0,0-1.79-1.79H32.89a1.79,1.79,0,0,0-1.79,1.79v1.5a1.79,1.79,0,0,0,1.79,1.79h.4V23.71A5.19,5.19,0,0,1,32.77,26l-1.59,3.3a1.69,1.69,0,0,0-.4.83L21.7,48.92a2.48,2.48,0,0,0,2.15,3.71h27.7a2.43,2.43,0,0,0,2.14-1.24,2.41,2.41,0,0,0,0-2.42Zm-12.17,0C33,29.68,34.7,29,37.7,29s4.73.68,5.26,1.11l.13.27c-.27.41-2.05,1.25-5.39,1.25s-5.14-.85-5.4-1.24Zm.45-18a.29.29,0,0,1-.29-.29v-1.5a.29.29,0,0,1,.29-.29h9.44a.29.29,0,0,1,.29.29v1.5a.29.29,0,0,1-.29.29H32.89Zm7.72,1.5V23.71a6.76,6.76,0,0,0,.66,2.9L42,28a17.35,17.35,0,0,0-8.51,0l.69-1.42a6.76,6.76,0,0,0,.66-2.9V13.64Zm11.79,37a1,1,0,0,1-.85.49H23.85a1,1,0,0,1-.85-.49,1,1,0,0,1,0-1l8.61-17.84c1.27.92,3.73,1.35,6.07,1.35s4.79-.43,6.06-1.35L52.4,49.67A1,1,0,0,1,52.4,50.64Z"
                fill="none"
            />
            <path d="M39.25,35.58h1.68a.75.75,0,0,0,0-1.5H39.25a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M42.11,36.52H39.25a.75.75,0,0,0,0,1.5h2.86a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M39.25,40.46h1.68a.75.75,0,0,0,0-1.5H39.25a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M42.11,41.4H39.25a.75.75,0,0,0,0,1.5h2.86a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M39.25,45.34h1.68a.75.75,0,1,0,0-1.5H39.25a.75.75,0,0,0,0,1.5Z" fill="none" />
            <path d="M42.11,46.28H39.25a.75.75,0,0,0,0,1.5h2.86a.75.75,0,0,0,0-1.5Z" fill="none" />
            <path d="M40.93,48.72H39.25a.75.75,0,0,0,0,1.5h1.68a.75.75,0,1,0,0-1.5Z" fill="none" />
            <path
                d="M21.5,10A1.46,1.46,0,0,0,20,8.56H8.62A1.46,1.46,0,0,0,7.16,10v2.16a1.46,1.46,0,0,0,1.46,1.46h.09V47.56a5.08,5.08,0,0,0,5.07,5.07h1.1A5.08,5.08,0,0,0,20,47.56V13.64H20a1.46,1.46,0,0,0,1.46-1.46ZM10.3,21.15s.06-.13.16-.22h1.95a.75.75,0,0,0,.75-.75.45.45,0,0,0,0-.11A11.71,11.71,0,0,1,14.37,20c2.68,0,4.08.85,4.08,1.15s-1.4,1.16-4.08,1.16S10.3,21.45,10.3,21.15Zm4.58,30h-1.1a3.56,3.56,0,0,1-3.54-3.35h1a.75.75,0,1,0,0-1.5h-1v-.94h2.2a.75.75,0,0,0,0-1.5h-2.2V42.9h1a.75.75,0,0,0,0-1.5h-1v-.94h2.2a.75.75,0,1,0,0-1.5h-2.2V38h1a.75.75,0,0,0,0-1.5h-1v-.94h2.2a.75.75,0,0,0,0-1.5h-2.2v-.95h1a.75.75,0,1,0,0-1.5h-1v-.94h2.2a.75.75,0,0,0,0-1.5h-2.2v-.94h1a.75.75,0,1,0,0-1.5h-1v-.94h2.2a.75.75,0,0,0,0-1.5h-2.2v-.94h1a11,11,0,0,0,3.16.44A9.8,9.8,0,0,0,18.45,23V47.56A3.58,3.58,0,0,1,14.88,51.13ZM18.45,19.3a11.22,11.22,0,0,0-8.24,0v-.85h1a.75.75,0,0,0,0-1.5h-1V13.64h8.24ZM20,12.14H8.71v0H8.66l0-2.12L20,10Z"
                fill="none"
            />
        </svg>
    ),
    user_key: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M19 11v6" />
            <path d="M19 13h2" />
            <path d="M2 21a8 8 0 0 1 12.868-6.349" />
            <circle cx="10" cy="8" r="5" />
            <circle cx="19" cy="19" r="2" />
        </svg>
    ),
    user_round_group: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={props.className}>
            <path d="M17 21a5 5 0 00-10 0" />
            <path d="M22 10.5a3.5 3.5 0 00-5.507-2.868" />
            <path d="M7.507 7.632A3.5 3.5 0 002 10.5" />
            <circle cx="12" cy="13" r="3" />
            <circle cx="18.5" cy="4.5" r="2.5" />
            <circle cx="5.5" cy="4.5" r="2.5" />
        </svg>
    ),
    warning: (props) => (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
            <path d="M12 9v4" />
            <path d="M12 17h.01" />
        </svg>
    ),
    wrench: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M.102 2.223A3.004 3.004 0 0 0 3.78 5.897l6.341 6.252A3.003 3.003 0 0 0 13 16a3 3 0 1 0-.851-5.878L5.897 3.781A3.004 3.004 0 0 0 2.223.1l2.141 2.142L4 4l-1.757.364zm13.37 9.019.528.026.287.445.445.287.026.529L15 13l-.242.471-.026.529-.445.287-.287.445-.529.026L13 15l-.471-.242-.529-.026-.287-.445-.445-.287-.026-.529L11 13l.242-.471.026-.529.445-.287.287-.445.529-.026L13 11z" />
        </svg>
    ),
    x: (props) => (
        <svg
            {...props}
            className={props.className}
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 16">
            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
        </svg>
    ),
};
