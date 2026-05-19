'use client'

import { useRef, useState, useEffect } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import type { Member } from '@/lib/types'

interface MemberIdentityCardProps {
  member: Member
  onClose?: () => void
}

export function MemberIdentityCard({ member, onClose }: MemberIdentityCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const [logoLoaded, setLogoLoaded] = useState(false)
  const logoRef = useRef<HTMLImageElement | null>(null)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  useEffect(() => {
    const logo = new Image()
    logo.crossOrigin = 'anonymous'
    logo.onload = () => {
      logoRef.current = logo
      setLogoLoaded(true)
    }
    logo.onerror = () => {
      setLogoLoaded(true) // Still allow download without logo
    }
    logo.src = '/prp-logo.jpg'
  }, [])

  const drawCard = (ctx: CanvasRenderingContext2D, scale: number = 2) => {
    const width = 400 * scale
    const height = 250 * scale

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height)
    gradient.addColorStop(0, '#1a2744')
    gradient.addColorStop(0.5, '#243354')
    gradient.addColorStop(1, '#1a2744')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, width, height)

    // Watermark logo (center, semi-transparent)
    if (logoRef.current) {
      ctx.globalAlpha = 0.05
      const logoSize = 200 * scale
      ctx.drawImage(
        logoRef.current,
        (width - logoSize) / 2,
        (height - logoSize) / 2,
        logoSize,
        logoSize
      )
      ctx.globalAlpha = 1
    }

    // Top accent border
    const topGradient = ctx.createLinearGradient(0, 0, width, 0)
    topGradient.addColorStop(0, '#c94040')
    topGradient.addColorStop(0.5, '#d4a853')
    topGradient.addColorStop(1, '#c94040')
    ctx.fillStyle = topGradient
    ctx.fillRect(0, 0, width, 6 * scale)

    // Bottom accent border
    const bottomGradient = ctx.createLinearGradient(0, 0, width, 0)
    bottomGradient.addColorStop(0, '#d4a853')
    bottomGradient.addColorStop(0.5, '#c94040')
    bottomGradient.addColorStop(1, '#d4a853')
    ctx.fillStyle = bottomGradient
    ctx.fillRect(0, height - 4 * scale, width, 4 * scale)

    // Logo circle background
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.beginPath()
    ctx.arc(47 * scale, 47 * scale, 28 * scale, 0, Math.PI * 2)
    ctx.fill()

    // Logo
    if (logoRef.current) {
      ctx.save()
      ctx.beginPath()
      ctx.arc(47 * scale, 47 * scale, 24 * scale, 0, Math.PI * 2)
      ctx.clip()
      ctx.drawImage(
        logoRef.current,
        23 * scale,
        23 * scale,
        48 * scale,
        48 * scale
      )
      ctx.restore()
    }

    // Party Name
    ctx.fillStyle = '#ffffff'
    ctx.font = `bold ${16 * scale}px system-ui, sans-serif`
    ctx.fillText('Political Revolution Party', 85 * scale, 40 * scale)

    // Subtitle
    ctx.fillStyle = '#d4a853'
    ctx.font = `600 ${10 * scale}px system-ui, sans-serif`
    ctx.fillText('MEMBER IDENTITY CARD', 85 * scale, 58 * scale)

    // Member ID label
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.font = `${9 * scale}px system-ui, sans-serif`
    ctx.fillText('MEMBER ID', 20 * scale, 95 * scale)

    // Member ID value
    ctx.fillStyle = '#d4a853'
    ctx.font = `bold ${14 * scale}px system-ui, sans-serif`
    ctx.fillText(member.member_id, 20 * scale, 112 * scale)

    // Name label
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.font = `${9 * scale}px system-ui, sans-serif`
    ctx.fillText('NAME', 20 * scale, 135 * scale)

    // Name value
    ctx.fillStyle = '#ffffff'
    ctx.font = `600 ${14 * scale}px system-ui, sans-serif`
    const truncatedName = member.full_name.length > 30 
      ? member.full_name.substring(0, 30) + '...'
      : member.full_name
    ctx.fillText(truncatedName, 20 * scale, 152 * scale)

    // Phone label & value
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.font = `${9 * scale}px system-ui, sans-serif`
    ctx.fillText('PHONE', 20 * scale, 175 * scale)
    ctx.fillStyle = '#ffffff'
    ctx.font = `${12 * scale}px system-ui, sans-serif`
    ctx.fillText(member.phone || 'N/A', 20 * scale, 190 * scale)

    // Occupation label & value
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.font = `${9 * scale}px system-ui, sans-serif`
    ctx.fillText('OCCUPATION', 200 * scale, 175 * scale)
    ctx.fillStyle = '#ffffff'
    ctx.font = `${12 * scale}px system-ui, sans-serif`
    const truncatedOccupation = (member.occupation || 'N/A').length > 15
      ? (member.occupation || 'N/A').substring(0, 15) + '...'
      : (member.occupation || 'N/A')
    ctx.fillText(truncatedOccupation, 200 * scale, 190 * scale)

    // State label & value
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.font = `${9 * scale}px system-ui, sans-serif`
    ctx.fillText('STATE', 300 * scale, 95 * scale)
    ctx.fillStyle = '#ffffff'
    ctx.font = `${12 * scale}px system-ui, sans-serif`
    const truncatedState = (member.state || 'N/A').length > 12
      ? (member.state || 'N/A').substring(0, 12) + '...'
      : (member.state || 'N/A')
    ctx.fillText(truncatedState, 300 * scale, 110 * scale)

    // Member Since label & value
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.font = `${9 * scale}px system-ui, sans-serif`
    ctx.fillText('MEMBER SINCE', 300 * scale, 135 * scale)
    ctx.fillStyle = '#ffffff'
    ctx.font = `${12 * scale}px system-ui, sans-serif`
    ctx.fillText(formatDate(member.created_at), 300 * scale, 150 * scale)

    // Footer divider
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
    ctx.lineWidth = 1 * scale
    ctx.beginPath()
    ctx.moveTo(20 * scale, 215 * scale)
    ctx.lineTo(380 * scale, 215 * scale)
    ctx.stroke()

    // Website
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
    ctx.font = `${9 * scale}px system-ui, sans-serif`
    ctx.fillText('politicalrevolutionparty.in', 20 * scale, 235 * scale)

    // Email
    const truncatedEmail = member.email.length > 30
      ? member.email.substring(0, 30) + '...'
      : member.email
    ctx.textAlign = 'right'
    ctx.fillText(truncatedEmail, 380 * scale, 235 * scale)
    ctx.textAlign = 'left'
  }

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      const canvas = document.createElement('canvas')
      const scale = 2
      canvas.width = 400 * scale
      canvas.height = 250 * scale
      const ctx = canvas.getContext('2d')
      
      if (!ctx) {
        throw new Error('Canvas not supported')
      }

      drawCard(ctx, scale)

      const link = document.createElement('a')
      link.download = `PRP-Member-Card-${member.member_id}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()

      toast.success('Card downloaded successfully!')
    } catch {
      toast.error('Failed to download card. Please try taking a screenshot.')
    } finally {
      setIsDownloading(false)
    }
  }

  // Render preview using canvas
  useEffect(() => {
    if (canvasRef.current && logoLoaded) {
      const ctx = canvasRef.current.getContext('2d')
      if (ctx) {
        drawCard(ctx, 1)
      }
    }
  }, [logoLoaded, member])

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Identity Card Preview */}
      <div className="relative rounded-xl shadow-2xl overflow-hidden">
        <canvas
          ref={canvasRef}
          width={400}
          height={250}
          className="rounded-xl"
        />
      </div>

      {/* Download Button */}
      <div className="flex gap-3">
        <Button
          onClick={handleDownload}
          disabled={isDownloading}
          className="bg-prp-navy hover:bg-prp-navy/90 text-white"
        >
          {isDownloading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Download className="mr-2 h-4 w-4" />
              Download ID Card
            </>
          )}
        </Button>
        {onClose && (
          <Button variant="outline" onClick={onClose}>
            Register Another
          </Button>
        )}
      </div>

      {/* Instructions */}
      <p className="text-sm text-muted-foreground text-center max-w-md">
        Download your membership card and keep it safe. You can also take a screenshot of this card for your records.
      </p>
    </div>
  )
}
