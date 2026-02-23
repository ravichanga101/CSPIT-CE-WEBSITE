import LabPageLayout from "../../components/LabPageLayout";
import type { LabData } from "../../components/LabPageLayout";

const labData: LabData = {
  labNo: "617-A",
  labName: "Information and Network Security Research Lab",
  title: "Information and Network Security Research Lab",
  purchaseYear: "2016",
  quantity: 24,
  specifications: [
    { label: "Model", value: "HP-AIO 440 G9" },
    { label: "Processor", value: "Intel Core i7-14700 5.0 GHz CPU" },
    { label: "Memory", value: "16 GB DDR 5-32 GB  RAM" },
    { label: "Storage", value: "1 TB NVMe " },
    { label: "Peripherals", value: "HP Optical Mouse & Keyboard" },
    { label: "Display", value: 'HP 23.8" LED Monitor' },
  ],
};

export default function LabINSPage() {
  return <LabPageLayout data={labData} />;
}
