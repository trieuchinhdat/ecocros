import { ExternalLink, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/sanity/lib/image'

type AffiliateLinkProps = {
	layout: 'button' | 'horizontal' | 'vertical'
	buttonColor: 'default' | 'green' | 'red' | 'blue' | 'orange'
	image?: any
	title?: string
	shortInfo?: string
	price?: string
	rating?: number
	url: string
	buttonText?: string
}

// Helper: Map màu nút
const getButtonStyles = (color: string) => {
	switch (color) {
		case 'green':
			return 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'
		case 'red':
			return 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-200'
		case 'blue':
			return 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'
		case 'orange':
			return 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-200'
		default:
			return 'bg-gray-900 hover:bg-black text-white shadow-gray-200' // Default Black
	}
}

// Helper: Render sao
const RatingStars = ({ rating }: { rating: number }) => {
	if (!rating) return null
	return (
		<div className="flex items-center gap-1 text-yellow-400">
			<span className="mr-1 text-sm font-bold text-gray-700">{rating}</span>
			{[...Array(5)].map((_, i) => (
				<Star
					key={i}
					size={14}
					fill={i < Math.floor(rating) ? 'currentColor' : 'none'}
					strokeWidth={2}
					className={
						i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
					}
				/>
			))}
		</div>
	)
}

export default function AffiliateLink({
	layout = 'horizontal',
	buttonColor = 'default',
	image,
	title,
	shortInfo,
	price,
	rating,
	url,
	buttonText = 'View Offer',
}: AffiliateLinkProps) {
	const btnClass = `group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 ${getButtonStyles(buttonColor)}`

	// --- 1. CHỈ HIỂN THỊ NÚT (BUTTON ONLY) ---
	if (layout === 'button') {
		return (
			<div className="my-4 flex justify-center lg:my-6">
				<Link
					href={url}
					target="_blank"
					rel="nofollow sponsored noopener noreferrer"
					className={btnClass}
				>
					{buttonText}
					<ExternalLink className="h-4 w-4" />
				</Link>
			</div>
		)
	}

	// --- 2. CARD NGANG (HORIZONTAL - Tốt cho list trong bài viết) ---
	// --- 2. CARD NGANG (HORIZONTAL - Đã sửa theo yêu cầu) ---
	if (layout === 'horizontal') {
		return (
			<div className="group/card my-4 w-full rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-md lg:my-6">
				{/* PHẦN TRÊN: Ảnh + Thông tin */}
				<div className="flex items-start gap-4">
					{/* Cột Trái: Ảnh nhỏ vuông vức */}
					{image && (
						<div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50 p-1">
							<Image
								src={urlFor(image).width(200).height(200).url()}
								alt={title || ''}
								fill
								className="object-contain mix-blend-multiply"
							/>
						</div>
					)}

					{/* Cột Phải: Thông tin chi tiết */}
					<div className="min-w-0 flex-1">
						{/* Tên sản phẩm */}
						<h3 className="text-base leading-tight font-bold text-gray-900 transition-colors group-hover/card:text-blue-700">
							{title}
						</h3>

						{/* Hàng: Sao + Giá */}
						<div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
							{rating && <RatingStars rating={rating} />}

							{/* Giá hiển thị ngay cạnh sao hoặc xuống dòng tùy độ dài */}
							{price && (
								<span className="rounded bg-emerald-50 px-2 py-0.5 text-sm font-bold text-emerald-600">
									{price}
								</span>
							)}
						</div>

						{/* Info ngắn */}
						{shortInfo && (
							<p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
								{shortInfo}
							</p>
						)}
					</div>
				</div>

				{/* PHẦN DƯỚI: Button Full Width */}
				<div className="mt-4 border-t border-dashed border-gray-100 pt-3">
					<Link
						href={url}
						target="_blank"
						rel="nofollow sponsored noopener noreferrer"
						className={`${btnClass} w-full text-base`}
					>
						{buttonText}
						<ExternalLink className="h-4 w-4 opacity-80" />
					</Link>
				</div>
			</div>
		)
	}

	// --- 3. CARD DỌC (VERTICAL - Tốt cho Sidebar hoặc Grid 2-3 cột) ---
	if (layout === 'vertical') {
		return (
			<div className="mx-auto my-4 max-w-[320px] rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-lg lg:my-6">
				{/* Ảnh */}
				{image && (
					<div className="relative mb-4 aspect-square w-full overflow-hidden rounded-lg bg-gray-50 p-4">
						<Image
							src={urlFor(image).width(500).url()}
							alt={title || ''}
							fill
							className="object-contain mix-blend-multiply"
						/>
					</div>
				)}

				{/* Nội dung */}
				<div className="space-y-2 text-center">
					<h3 className="text-lg leading-tight font-bold text-gray-900">
						{title}
					</h3>

					<div className="flex items-center justify-center gap-3">
						{rating && <RatingStars rating={rating} />}
						{price && (
							<span className="text-lg font-bold text-emerald-600">
								{price}
							</span>
						)}
					</div>

					{shortInfo && (
						<p className="mt-3 line-clamp-3 border-t border-gray-100 px-2 pt-3 text-sm text-gray-500">
							{shortInfo}
						</p>
					)}

					<div className="pt-2">
						<Link
							href={url}
							target="_blank"
							rel="nofollow sponsored noopener noreferrer"
							className={`${btnClass} w-full`}
						>
							{buttonText}
						</Link>
					</div>
				</div>
			</div>
		)
	}

	return null
}
