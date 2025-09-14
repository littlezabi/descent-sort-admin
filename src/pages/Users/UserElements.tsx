import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import DefaultInputs from "../../components/form/form-elements/DefaultInputs";
import PageMeta from "../../components/common/PageMeta";
import UsersTable from "./UsersTable";
import { Modal } from "../../components/ui/modal";
import { useState } from "react";
import Button from "../../components/ui/button/Button";
import { Icon } from '@iconify-icon/react'
import CreateUserForm from "./UserForm";

export default function UsersElements() {
  const [modalOpen, setModalOpen] = useState(false)
  return (
    <div>
      <PageMeta
        title="React.js Form Elements Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Form Elements  Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Manage Users" />
      <div className="">
        <div className="mb-8">
          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            className=''
            showCloseButton={true}
            isFullscreen={false}
            title="Create New User"
          >
            <CreateUserForm />
          </Modal>

          <div className="m-4">
            <div>
              <Button
                variant="outline"
                onClick={() => setModalOpen(true)}
                className="font-semibold w-[180px]"
                endIcon={<Icon icon="uiw:user-add" size={24} />}
              >
                Add User
              </Button>
            </div>
          </div>
          <UsersTable />
        </div>
        {/* <SelectInputs />
          <TextAreaInput />
          <InputStates /> */}
      </div>
    </div>
  );
}
