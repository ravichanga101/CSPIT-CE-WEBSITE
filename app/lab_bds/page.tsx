import LabPageLayout from "../../components/LabPageLayout";
import type { LabData } from "../../components/LabPageLayout";

const labData: LabData = {
  labNo: "628-B",
  labName: "Big Data Analytics Research Lab-II",
  title: "Big Data Analytics Research Lab",
  purchaseYear: "2020",
  quantity: 49,
  specifications: [
    { label: "Model", value: "HP 200 G3 All-in-One" },
    { label: "Processor", value: "Intel Core i5-8250U, 1.6 GHz base (up to 3.4 GHz with Turbo Boost)" },
    { label: "Cache & Cores", value: "6 MB cache, 4 cores" },
    { label: "Graphics", value: "Intel UHD Graphics 620" },
    { label: "Memory", value: "16 GB LPDDR4 SODIMM RAM" },
    { label: "Storage", value: "1 TB (3.5 in) 7200 rpm HDD" },
    { label: "Display", value: '54.61 cm (21.5") FHD IPS WLED-backlit LCD' },
    { label: "Peripherals", value: "HP USB Keyboard, HP USB Mouse" },
    { label: "Audio & Camera", value: "Integrated stereo speakers, 1 MP HD Webcam (1280×720), Microphone" },
    { label: "Networking", value: "Realtek RTL8111HSH-CG Gigabit Ethernet Controller" },
  ],
};

export default function LabBDSPage() {
  return <LabPageLayout data={labData} />;
}
