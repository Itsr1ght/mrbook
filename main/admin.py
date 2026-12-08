from django.contrib import admin

from .models import Book, User


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ("title", "author", "published_by", "pub_date", "upload_date", "upload_by")
    list_filter = ("pub_date", "upload_date")
    search_fields = ("title", "author", "published_by")
    autocomplete_fields = ("upload_by",)
    date_hierarchy = "upload_date"


@admin.register(User)
class LibraryUserAdmin(admin.ModelAdmin):
    list_display = ("name", "permission")
    list_filter = ("permission",)
    search_fields = ("name",)
