"use client";
import { Plus, Trash2, TreesIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useState } from "react";
import { createCategory, deleteCategory } from "@/actions/admin-actions";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import router from "next/router";


type Category = {
    id: number;
    name: string;
    createdAt: Date;
}

interface CategoryManagerProps {
    categories: Category[];
}

function CategoryManager({categories : initialCategories}: CategoryManagerProps) {
    const [categories, setCategories] = useState<Category[]>(initialCategories || []);
    const [newCategoryName, setNewCategoryName] = useState("");

    const handleAddNewCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("name", newCategoryName);
            const result = await createCategory(formData);
            if (result?.success) {
                const newCatagory = {
                    id :  Math.max(0, ...categories.map(c => c.id)) + 1,
                    name: newCategoryName,
                    createdAt: new Date()
                }
                setCategories([...categories, newCatagory]);
                setNewCategoryName("");
            }
        } catch (error) {
            console.log(error);
            
        }
    }

    const handleDeleteCategory = async (categoryId: number) => {
        try {
            const result = await deleteCategory(categoryId);

            if (result?.success) {
                setCategories(prev =>
                    prev.filter(category => category.id !== categoryId)
                   
                );
                
            }
                    
        } catch (error) {
            console.error(error);
        }
    };


    return (
        <div>
          <form onSubmit={handleAddNewCategory}>
            <div>
                <Label htmlFor="categoryName">New Category</Label>
                <div className="flex gap-2 mt-2">
                    <Input
                        className="border-black" id="categoryName" placeholder="enter category name"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        >
                       
                     </Input>
                    <Button type="submit">
                        <Plus/>
                        Add
                    </Button>
                </div>
            </div>
          </form>
          <div>
            <h3 className="text-lg font-semibold mt-2">
                Categories
            </h3>
            {
                categories.length === 0 ?
                <p> No Categories added</p> :
                <Table>
                    <TableHeader>
                    <TableRow>
                         <TableHead className="w-[100px]">name</TableHead>
                          <TableHead className="w-[100px]">created</TableHead>
                           <TableHead className="w-[100px]">actions</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                        {
                            categories.map((category) => (
                                <TableRow key={category.id}>
                                  <TableCell>{category.name}</TableCell>
                                    <TableCell>{category.createdAt.toDateString()}</TableCell>
                                    <TableCell>
                               <Button
                                onClick={() => handleDeleteCategory(category.id)}
                                variant="ghost"
                                size="sm"
                                >
                                <Trash2 />
                                </Button>


                                    </TableCell>
                            </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            }
          </div>
        </div>
    )
}

export default CategoryManager;