import LabPageLayout from "../../components/LabPageLayout";
import type { LabData } from "../../components/LabPageLayout";

const labData: LabData = {
  labNo: "601",
  labName: "Mobile Application & Development",
  title: "Mobile Application & Development",
  purchaseYear: "2019",
  quantity: 21,
  specifications: [
    { label: "Model", value: "Apple A1418 iMac" },
    { label: "Processor", value: "2.3 GHz dual-core Intel Core i5 (Turbo Boost up to 3.6 GHz)" },
    { label: "Display", value: '21.5" LED-backlit, 1920×1080 resolution, millions of colours' },
    { label: "Memory", value: "8 GB 2133 MHz DDR4" },
    { label: "Storage", value: "1 TB (5400 rpm) hard drive" },
    { label: "Graphics", value: "Intel Iris Plus Graphics 640" },
    { label: "Ports", value: "DisplayPort, Thunderbolt (up to 40 Gbps), USB 3.1 Gen 2 (up to 10 Gbps)" },
    { label: "Peripherals", value: "Wireless Keyboard, Wireless Mouse" },
    { label: "Networking", value: "802.11ac Wi-Fi (IEEE 802.11a/b/g/n compatible)" },
  ],
};

export default function LabMACPage() {
  return <LabPageLayout data={labData} />;
}
