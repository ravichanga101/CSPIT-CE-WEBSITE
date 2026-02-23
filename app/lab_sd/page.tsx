import LabPageLayout from "../../components/LabPageLayout";
import type { LabData } from "../../components/LabPageLayout";

const labData: LabData = {
  labNo: "616-B",
  labName: "Software Development Lab",
  title: "Software Development Lab",
  purchaseYear: "2018",
  quantity: 22,
  specifications: [
    { label: "Model", value: "HP-AIO 440 G9" },
    { label: "Processor", value: "Intel Core i7-14700 5.0 GHz CPU" },
    { label: "Memory", value: "16 GB DDR 5-32 GB  RAM" },
    { label: "Storage", value: "1 TB NVMe " },
    { label: "Peripherals", value: "HP Optical Mouse & Keyboard" },
    { label: "Display", value: 'HP 23.8" LED Monitor' },
  ],
};

export default function LabSDPage() {
  return <LabPageLayout data={labData} />;
}

// 616-A(22),617-A(24),B(24),618-A(24),618-B(24)