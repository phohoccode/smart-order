type BuildVietQrPayloadInput = {
  accountName?: string | null;
  accountNumber: string;
  amount: number;
  bankCode: string;
  transferContent: string;
};

function buildField(id: string, value: string) {
  return `${id}${value.length.toString().padStart(2, '0')}${value}`;
}

function crc16CcittFalse(value: string) {
  let crc = 0xffff;

  for (let index = 0; index < value.length; index += 1) {
    crc ^= value.charCodeAt(index) << 8;

    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function buildVietQrPayload(input: BuildVietQrPayloadInput) {
  const bankCode = input.bankCode.trim();
  const accountNumber = input.accountNumber.trim();
  const accountName = input.accountName?.trim();
  const transferContent = input.transferContent.trim();
  const amount = Math.round(input.amount);
  const consumerAccount =
    buildField('00', bankCode) + buildField('01', accountNumber);
  const merchantAccount =
    buildField('00', 'A000000727') +
    buildField('01', consumerAccount) +
    buildField('02', 'QRIBFTTA');
  const additionalData = transferContent
    ? buildField('08', transferContent.slice(0, 99))
    : '';
  const payloadWithoutCrc = [
    buildField('00', '01'),
    buildField('01', '12'),
    buildField('38', merchantAccount),
    buildField('53', '704'),
    amount > 0 ? buildField('54', String(amount)) : '',
    buildField('58', 'VN'),
    accountName ? buildField('59', accountName.slice(0, 25)) : '',
    additionalData ? buildField('62', additionalData) : '',
    '6304',
  ].join('');

  return `${payloadWithoutCrc}${crc16CcittFalse(payloadWithoutCrc)}`;
}
