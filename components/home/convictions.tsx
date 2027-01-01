import { ConvictionsView } from '@/components/home/convictions-view'
import { fallbackConvictions } from '@/lib/convictions-content'

export function Convictions() {
  return <ConvictionsView initial={fallbackConvictions} />
}
