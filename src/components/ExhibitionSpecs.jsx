export default function ExhibitionSpecs({ specs }) {
  const specRows = [
    { label: '相机设备', value: specs.camera },
    { label: '镜头', value: specs.lens },
    { label: '焦段', value: specs.focalLength },
    { label: '快门', value: specs.shutter },
    { label: '光圈', value: specs.aperture },
    { label: 'ISO', value: specs.iso },
    { label: '文件编号', value: specs.fileId },
    { label: '关键词', value: specs.keywords }
  ];

  return specRows.map((spec) => (
    <div key={spec.label} className="exhibition-spec-line">
      <span className="exhibition-spec-label">{spec.label}</span>
      <span className="exhibition-spec-value">{spec.value}</span>
    </div>
  ));
}
