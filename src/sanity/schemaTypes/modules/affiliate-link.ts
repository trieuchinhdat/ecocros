import { defineField, defineType } from 'sanity'
import { LinkIcon } from '@sanity/icons'

export default defineType({
	name: 'affiliateLink',
	title: 'Affiliate Product',
	type: 'object',
	icon: LinkIcon,
	fields: [
		// --- CẤU HÌNH GIAO DIỆN ---
		defineField({
			name: 'layout',
			title: 'Kiểu hiển thị',
			type: 'string',
			options: {
				list: [
					{ title: 'Chỉ Button', value: 'button' },
					{ title: 'Card Ngang (Horizontal - Liệt kê)', value: 'horizontal' },
					{ title: 'Card Dọc (Vertical - So sánh/Lưới)', value: 'vertical' },
				],
				layout: 'radio',
			},
			initialValue: 'horizontal',
		}),
		defineField({
			name: 'buttonColor',
			title: 'Màu nút CTA',
			description:
				'Chọn màu phù hợp với ngữ cảnh (VD: Đỏ cho Sale, Xanh cho An toàn)',
			type: 'string',
			options: {
				list: [
					{ title: 'Mặc định (Đen/Brand)', value: 'default' },
					{ title: 'Xanh lá (Amazon/Buy)', value: 'green' },
					{ title: 'Đỏ (Hot/Sale)', value: 'red' },
					{ title: 'Xanh dương (Info)', value: 'blue' },
					{ title: 'Cam (Lưu ý)', value: 'orange' },
				],
				layout: 'radio',
			},
			initialValue: 'default',
			hidden: ({ parent }) => !parent?.layout, // Hiện luôn
		}),

		// --- NỘI DUNG ---
		defineField({
			name: 'image',
			title: 'Hình ảnh',
			type: 'image',
			options: { hotspot: true },
			// Chỉ Button thì không cần ảnh
			hidden: ({ parent }) => parent?.layout === 'button',
		}),
		defineField({
			name: 'title',
			title: 'Tên sản phẩm',
			type: 'string',
			// Button không cần title dài dòng, lấy buttonText làm chính
			hidden: ({ parent }) => parent?.layout === 'button',
		}),
		defineField({
			name: 'rating',
			title: 'Đánh giá (Sao)',
			description: 'VD: 4.5 (Thị trường Mỹ rất thích xem rating)',
			type: 'number',
			validation: (Rule) => Rule.min(0).max(5).precision(1),
			hidden: ({ parent }) => parent?.layout === 'button',
		}),
		defineField({
			name: 'price',
			title: 'Giá',
			description: 'VD: $99.00',
			type: 'string',
			hidden: ({ parent }) => parent?.layout === 'button',
		}),
		defineField({
			name: 'shortInfo',
			title: 'Thông tin ngắn',
			description: '1-2 dòng mô tả key point (VD: Best for battery life)',
			type: 'text',
			rows: 2,
			hidden: ({ parent }) => parent?.layout === 'button',
		}),

		// --- LINK ---
		defineField({
			name: 'url',
			title: 'Link Affiliate',
			type: 'url',
			validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }).required(),
		}),
		defineField({
			name: 'buttonText',
			type: 'string',
			title: 'Chữ trên nút',
			initialValue: 'Check Price',
		}),
	],
	preview: {
		select: {
			title: 'title',
			subtitle: 'buttonText',
			media: 'image',
			layout: 'layout',
		},
		prepare({ title, subtitle, media, layout }) {
			return {
				title: title || subtitle,
				subtitle: `Layout: ${layout}`,
				media: media || LinkIcon,
			}
		},
	},
})
