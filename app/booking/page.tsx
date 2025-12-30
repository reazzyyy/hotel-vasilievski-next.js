'use client';

import Script from "next/script";


export default function BookingPage() { 

    return (
        <>
            <Script src="https://pms.frontdesk24.ru/onlineWidget/bookWidget.js"></Script>
            <div id="book-widget"></div>
            <Script>    FD24BookWidget.createWidget("book-widget", "772F0121-1678-4D12-8844-1AE6393E6F0C", undefined);</Script>
        </>
    )
}