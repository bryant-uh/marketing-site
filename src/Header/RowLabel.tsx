'use client'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

interface CompanyLinkRowData {
  label?: string
}

export const RowLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<CompanyLinkRowData>()

  const label = data?.data?.label
    ? `${data?.data?.label}`
    : `Company link ${data.rowNumber !== undefined ? data.rowNumber + 1 : ''}`

  return <div>{label}</div>
}
