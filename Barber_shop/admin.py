from django.contrib import admin
from .models import Booking, Review


class BookingAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'service', 'date', 'time', 'branch', 'booked_at')
    list_filter = ('branch', 'service', 'date')
    search_fields = ('name', 'phone', 'email')


class ReviewAdmin(admin.ModelAdmin):
    list_display = ('name', 'service', 'rating', 'approved', 'created_at')
    list_filter = ('approved', 'service', 'rating')
    search_fields = ('name', 'review_text')
    list_editable = ('approved',)
    actions = ['approve_reviews', 'reject_reviews']

    def approve_reviews(self, request, queryset):
        queryset.update(approved=True)
        self.message_user(request, f'{queryset.count()} review(s) approved.')
    approve_reviews.short_description = 'Approve selected reviews'

    def reject_reviews(self, request, queryset):
        queryset.update(approved=False)
        self.message_user(request, f'{queryset.count()} review(s) hidden.')
    reject_reviews.short_description = 'Hide selected reviews'


admin.site.register(Booking, BookingAdmin)
admin.site.register(Review, ReviewAdmin)